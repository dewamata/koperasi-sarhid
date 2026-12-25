import React, { useEffect, useMemo, useRef, useState } from 'react';
import { seedDB } from './data/seed.js';
import { rp, today } from './utils.js';
import { LogoMark, Avatar } from './components/ui.jsx';
import { Home, Shop, DonasiPage, RealisasiPage, BeritaPage, AgendaPage, Login, Register, Checkout, Footer, DonasiModal, NewsModal } from './views/Public.jsx';
import Dashboard from './views/Dashboard.jsx';

const DB_KEY = 'sarhid_db_v1';
const USER_KEY = 'sarhid_user_v1';
const CART_KEY = 'sarhid_cart_v1';

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.users && parsed.products) return parsed;
    }
  } catch (e) { /* abaikan */ }
  return structuredClone(seedDB);
}

export default function App() {
  const [db, setDb] = useState(loadDB);
  const [userId, setUserId] = useState(() => localStorage.getItem(USER_KEY) || '');
  const [view, setViewState] = useState('home');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  });
  const [toastMsg, setToastMsg] = useState('');
  const [donasiProgram, setDonasiProgram] = useState(null);
  const [readPost, setReadPost] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const toastTimer = useRef(null);

  const user = useMemo(() => db.users.find((u) => u.id === userId && u.status === 'Aktif') || null, [db, userId]);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  useEffect(() => { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} }, [db]);
  useEffect(() => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }, [cart]);

  const toast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 4200);
  };

  const setView = (v) => {
    if ((v === 'dashboard') && !user) { setViewState('login'); window.scrollTo({ top: 0 }); return; }
    setViewState(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const update = (fn) => setDb((prev) => {
    const next = structuredClone(prev);
    fn(next);
    return next;
  });

  const onLogin = (u) => {
    setUserId(u.id);
    localStorage.setItem(USER_KEY, u.id);
    setViewState('dashboard');
    window.scrollTo({ top: 0 });
    toast(`👋 Selamat datang, ${u.nama}! Anda masuk sebagai ${u.role === 'admin' ? 'Super Admin' : u.role === 'pengurus' ? 'Pengurus' : 'Anggota Relawan'}.`);
  };

  const logout = () => {
    setUserId('');
    localStorage.removeItem(USER_KEY);
    setViewState('home');
    toast('👋 Anda telah keluar. Terima kasih atas dedikasi Anda untuk kemanusiaan.');
  };

  const resetDemo = () => {
    localStorage.removeItem(DB_KEY);
    setDb(structuredClone(seedDB));
    setCart([]);
    toast('🔄 Data demo dikembalikan ke kondisi awal.');
  };

  /* ---------- Cart ---------- */
  const addToCart = (p) => {
    setCart((prev) => {
      const found = prev.find((c) => c.id === p.id);
      if (found) return prev.map((c) => (c.id === p.id ? { ...c, qty: Math.min(p.stok || 99, c.qty + 1) } : c));
      return [...prev, { id: p.id, qty: 1 }];
    });
    toast(`🛒 ${p.nama} ditambahkan ke keranjang.`);
  };
  const setCartQty = (id, qty) => {
    setCart((prev) => (qty <= 0 ? prev.filter((c) => c.id !== id) : prev.map((c) => (c.id === id ? { ...c, qty } : c))));
  };

  /* ---------- Donasi ---------- */
  const submitDonasi = (programId, amount, nama, bukti) => {
    update((d) => {
      const p = d.programs.find((x) => x.id === programId);
      if (p) { p.terkumpul += amount; p.donatur += 1; }
      if (!d.donations) d.donations = [];
      d.donations.unshift({ nama, nominal: amount, prog: p ? p.judul : '', tanggal: today(), bukti });
    });
    setDonasiProgram(null);
    toast(`❤️ Jazakumullah khairan! Donasi ${rp(amount)} untuk program tercatat. ${bukti ? 'Bukti transfer terlampir.' : ''}`);
  };

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'donasi', label: 'Donasi' },
    { id: 'realisasi', label: 'Realisasi' },
    { id: 'berita', label: 'Berita' },
    { id: 'agenda', label: 'Agenda' },
    { id: 'shop', label: 'Toko SAR' },
  ];

  const renderView = () => {
    switch (view) {
      case 'shop': return <Shop db={db} user={user} addToCart={addToCart} />;
      case 'donasi': return <DonasiPage db={db} openDonasi={setDonasiProgram} />;
      case 'realisasi': return <RealisasiPage db={db} />;
      case 'berita': return <BeritaPage db={db} onRead={setReadPost} />;
      case 'agenda': return <AgendaPage db={db} toast={toast} />;
      case 'login': return user ? <Dashboard db={db} user={user} update={update} toast={toast} setView={setView} goShop={() => setView('shop')} openDonasi={setDonasiProgram} /> : <Login db={db} onLogin={onLogin} setView={setView} toast={toast} />;
      case 'register': return <Register db={db} update={update} toast={toast} setView={setView} />;
      case 'checkout': return <Checkout db={db} user={user} cart={cart} setCartQty={setCartQty} update={update} toast={toast} setView={setView} clearCart={() => setCart([])} />;
      case 'dashboard': return user ? <Dashboard db={db} user={user} update={update} toast={toast} setView={setView} goShop={() => setView('shop')} openDonasi={setDonasiProgram} /> : <Login db={db} onLogin={onLogin} setView={setView} toast={toast} />;
      default: return <Home db={db} user={user} setView={setView} openDonasi={setDonasiProgram} addToCart={addToCart} />;
    }
  };

  return (
    <div>
      {/* ===== TOPBAR ===== */}
      <header className="topbar no-print">
        <div className="topbar-in">
          <div className="logo" onClick={() => setView('home')}>
            <LogoMark />
            <div>
              <div className="logo-t1">SAR HIDAYATULLAH</div>
              <div className="logo-t2">Koperasi Serba Usaha</div>
            </div>
          </div>
          <nav className="navmain">
            {navItems.map((n) => (
              <button key={n.id} className={view === n.id ? 'on' : ''} onClick={() => setView(n.id)}>{n.label}</button>
            ))}
          </nav>
          <div className="top-right">
            <button className="iconbtn" onClick={() => setView('checkout')} aria-label="Keranjang" title="Keranjang belanja">
              🛒{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {user ? (
              <>
                <button className="btn btn-primary btn-sm navcta" onClick={() => setView('dashboard')}>
                  <Avatar name={user.nama} size="sm" /> Dashboard
                </button>
                <button className="iconbtn" onClick={logout} title="Keluar" aria-label="Keluar">⏻</button>
              </>
            ) : (
              <>
                <button className="btn btn-ghost btn-sm navcta" onClick={() => setView('login')}>Masuk</button>
                <button className="btn btn-primary btn-sm navcta" onClick={() => setView('register')}>Daftar Anggota</button>
              </>
            )}
            <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobilemenu">
            {navItems.map((n) => (
              <button key={n.id} className={view === n.id ? 'on' : ''} onClick={() => setView(n.id)}>{n.label}</button>
            ))}
            {user ? (
              <>
                <button onClick={() => setView('dashboard')}>📊 Dashboard ({user.role})</button>
                <button onClick={logout}>⏻ Keluar</button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')}>🔐 Masuk Dashboard</button>
                <button onClick={() => setView('register')}>🧑‍🚒 Daftar Anggota Relawan</button>
              </>
            )}
            <button className="tiny muted" onClick={resetDemo}>🔄 Reset data demo</button>
          </div>
        )}
      </header>

      {/* ===== CONTENT ===== */}
      <main>{renderView()}</main>

      <Footer setView={setView} db={db} toast={toast} />

      {/* ===== BOTTOM NAV (mobile) ===== */}
      <nav className="bottomnav no-print">
        <button className={view === 'home' ? 'on' : ''} onClick={() => setView('home')}><span className="bic">🏠</span>Beranda</button>
        <button className={view === 'shop' ? 'on' : ''} onClick={() => setView('shop')}><span className="bic">🛍️</span>Toko{cartCount > 0 && <span className="bdg">{cartCount}</span>}</button>
        <button className={view === 'donasi' ? 'on' : ''} onClick={() => setDonasiProgram(db.programs[0])}><span className="bic">❤️</span>Donasi</button>
        <button className={view === 'berita' ? 'on' : ''} onClick={() => setView('berita')}><span className="bic">📰</span>Berita</button>
        <button className={(view === 'dashboard' || view === 'login') ? 'on' : ''} onClick={() => setView(user ? 'dashboard' : 'login')}><span className="bic">{user ? '👤' : '🔐'}</span>{user ? 'Akun' : 'Masuk'}</button>
      </nav>

      {/* ===== MODALS & TOAST ===== */}
      {donasiProgram && <DonasiModal program={donasiProgram} onClose={() => setDonasiProgram(null)} onSubmit={submitDonasi} />}
      {readPost && <NewsModal post={readPost} onClose={() => setReadPost(null)} setView={setView} />}

      {view === 'home' && (
        <button className="btn btn-ghost btn-sm no-print" onClick={resetDemo}
          style={{ position: 'fixed', right: 16, bottom: 88, zIndex: 50, borderRadius: 99, fontSize: 12 }}>
          🔄 Reset Demo
        </button>
      )}

      {toastMsg && <div className="toast" role="status"><span>{toastMsg}</span></div>}
    </div>
  );
}
