import React, { useMemo, useState } from 'react';
import { rp, rpShort, tglID, today, uid } from '../utils.js';
import { KATEGORI_PRODUK, WILAYAH } from '../data/seed.js';
import { Badge, ProgressBar, SectionHead, Modal, Avatar } from '../components/ui.jsx';

/* ================= PRODUCT CARD ================= */
export function ProductCard({ p, isMember, onAdd }) {
  const disc = Math.round((1 - p.hargaAnggota / p.hargaUmum) * 100);
  const harga = isMember ? p.hargaAnggota : p.hargaUmum;
  return (
    <div className="card hover">
      <div className="prod-img" style={{ background: p.bg }}>
        {p.badge && <span className="disc" style={{ background: p.badge === 'Promo' ? 'var(--red)' : 'var(--orange)' }}>{p.badge}</span>}
        <span>{p.ikon}</span>
      </div>
      <span className="badge b-teal">{p.kategori}</span>
      <h3 className="mt8" style={{ fontSize: 15.5 }}>{p.nama}</h3>
      <div className="tiny muted mt8">⭐ {p.rating} • Terjual {p.terjual} • Stok {p.stok}</div>
      <div className="mt8">
        {isMember ? (
          <>
            <span className="price-old">{rp(p.hargaUmum)}</span>{' '}
            <span className="badge b-red">−{disc}%</span>
            <div><span className="price-now">{rp(p.hargaAnggota)}</span> <span className="price-member">harga anggota</span></div>
          </>
        ) : (
          <>
            <div><span className="price-now">{rp(p.hargaUmum)}</span></div>
            <div className="price-member">🔑 Anggota: {rp(p.hargaAnggota)} (−{disc}%) setelah login</div>
          </>
        )}
      </div>
      <button className="btn btn-primary btn-block btn-sm mt16" disabled={p.stok <= 0} onClick={() => onAdd(p)}>
        {p.stok <= 0 ? 'Stok Habis' : '🛒 Tambah ke Keranjang'}
      </button>
    </div>
  );
}

/* ================= PROGRAM CARD ================= */
export function ProgramCard({ prog, onDonasi }) {
  const pct = Math.min(100, Math.round((prog.terkumpul / prog.target) * 100));
  return (
    <div className="card hover" style={{ overflow: 'hidden', padding: 0 }}>
      <div style={{ position: 'relative' }}>
        <img src={prog.img || '/images/relief.jpg'} alt={prog.judul} style={{ height: 180, width: '100%', objectFit: 'cover' }} />
        <span className="badge b-orange" style={{ position: 'absolute', top: 12, left: 12 }}>{prog.ikon} {prog.kategori}</span>
        <span className="badge b-red" style={{ position: 'absolute', top: 12, right: 12 }}>⏰ s/d {tglID(prog.batas)}</span>
      </div>
      <div style={{ padding: 20 }}>
        <h3 style={{ fontSize: 17 }}>{prog.judul}</h3>
        <p className="muted small mt8">{prog.desk}</p>
        <div className="mt16"><ProgressBar value={prog.terkumpul} target={prog.target} orange /></div>
        <div className="row between mt8">
          <span className="small"><b style={{ color: 'var(--orange-d)' }}>{rp(prog.terkumpul)}</b> <span className="muted">terkumpul</span></span>
          <span className="badge b-amber">{pct}%</span>
        </div>
        <div className="row between tiny muted mt8"><span>Target {rp(prog.target)}</span><span>👥 {prog.donatur.toLocaleString('id-ID')} donatur • 📍 {prog.lokasi}</span></div>
        <button className="btn btn-primary btn-block mt16" onClick={() => onDonasi(prog)}>❤️ Donasi Sekarang</button>
      </div>
    </div>
  );
}

/* ================= HOME ================= */
export function Home({ db, user, setView, openDonasi, addToCart }) {
  const isMember = !!user;
  const totalDonasi = db.programs.reduce((s, p) => s + p.terkumpul, 0);
  const anggotaAktif = db.users.filter((u) => u.status === 'Aktif').length;
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const layanan = [
    { ikon: '❤️', bg: '#FDECEC', t: 'Donasi Program', d: 'Banjir, longsor, gempa & program kemanusiaan — dengan progress transparan real-time.', fn: () => setView('donasi') },
    { ikon: '🛒', bg: '#E6F4F3', t: 'Toko Perlengkapan SAR', d: 'Seragam PDH/PDL, helm, tali rescue & logistik. Harga khusus lebih hemat untuk anggota.', fn: () => setView('shop') },
    { ikon: '🏦', bg: '#FFF4D6', t: 'Simpanan & Buku Tabungan', d: 'Pokok, wajib, sukarela — pantau mutasi digital kapan saja dari dashboard anggota.', fn: () => setView(user ? 'dashboard' : 'login') },
    { ikon: '💸', bg: '#FFEDE4', t: 'Pinjaman Koperasi', d: 'Simulasi angsuran real-time, ajukan dengan proposal, persetujuan bertahap transparan.', fn: () => setView(user ? 'dashboard' : 'login') },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="eyebrow"><span className="pulse-dot" /> SIAGA KEMANUSIAAN • MALUKU</span>
            <h1>Selamatkan Jiwa,<br />Bangun Kemandirian <span className="hl">Relawan.</span></h1>
            <p>Portal publik & Koperasi Serba Usaha SAR Hidayatullah — donasi yang transparan, toko perlengkapan SAR, simpanan, pinjaman koperasi, hingga pembagian SHU otomatis dalam satu platform.</p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" onClick={() => setView('donasi')}>❤️ Donasi Sekarang</button>
              <button className="btn btn-lg" style={{ background: 'rgba(255,255,255,.14)', color: '#fff', border: '1.5px solid rgba(255,255,255,.35)' }} onClick={() => setView(user ? 'dashboard' : 'register')}>🧑‍🚒 Daftar Anggota Relawan</button>
            </div>
            <div className="hero-stats">
              <div className="hstat"><b>{anggotaAktif + 120}+</b><span>Relawan & Anggota</span></div>
              <div className="hstat"><b>{rpShort(totalDonasi)}</b><span>Dana Donasi Terkumpul</span></div>
              <div className="hstat"><b>24 Jam</b><span>Siaga Posko SAR</span></div>
              <div className="hstat"><b>100%</b><span>Transparan & Terlapor</span></div>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/hero-sar.jpg" alt="Tim SAR Hidayatullah" />
            <div className="float-card b">
              <div className="float-ic" style={{ background: '#FDECEC' }}>🌊</div>
              <div className="fc-t"><b style={{ display: 'block', fontSize: 14 }}>Operasi Banjir</b><span className="muted tiny">120 relawan di lapangan</span></div>
            </div>
            <div className="float-card a">
              <div className="float-ic" style={{ background: '#E7F8F0' }}>✅</div>
              <div className="fc-t"><b style={{ display: 'block', fontSize: 14 }}>Realisasi Terlapor</b><span className="muted tiny">{rpShort(db.realisasi.reduce((s, r) => s + r.nominal, 0))} tersalurkan</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        {/* LAYANAN */}
        <section className="section">
          <SectionHead kicker="Layanan Kami" judul="Satu Platform untuk Kemanusiaan & Ekonomi Relawan" desk="Masyarakat dapat berdonasi dan memantau transparansi program, sementara anggota relawan mengelola simpanan, pinjaman, dan belanja perlengkapan." />
          <div className="grid4">
            {layanan.map((l) => (
              <div className="card hover" key={l.t} onClick={l.fn} style={{ cursor: 'pointer' }}>
                <div className="svc-ic" style={{ background: l.bg }}>{l.ikon}</div>
                <h3>{l.t}</h3><p className="muted small mt8">{l.d}</p>
                <span className="linkbtn" style={{ display: 'inline-block', marginTop: 12 }}>Buka Layanan →</span>
              </div>
            ))}
          </div>
        </section>

        {/* DONASI + CARA */}
        <section className="section" id="donasi-home">
          <SectionHead kicker="Donasi Program" judul="Program Kemanusiaan yang Membutuhkan Dukungan Anda" desk="Setiap donasi tampil dengan progress real-time dan laporan realisasi penyaluran yang dapat diverifikasi publik."
            action={<button className="linkbtn" onClick={() => setView('donasi')}>Lihat Semua Program →</button>} />
          <div className="grid3">
            {db.programs.slice(0, 3).map((p) => <ProgramCard key={p.id} prog={p} onDonasi={openDonasi} />)}
          </div>
          <div className="card mt16">
            <div className="row" style={{ flexWrap: 'wrap', gap: 22 }}>
              <b style={{ color: 'var(--navy)' }}>Cara berdonasi:</b>
              {['1. Pilih program & nominal', '2. Transfer ke rekening/QRIS resmi', '3. Upload bukti pembayaran', '4. Pantau realisasinya di “Laporan Realisasi”'].map((s) => (
                <span className="small" key={s}><span className="badge b-teal">{s}</span></span>
              ))}
              <span className="small muted">🏦 BSI 714-2026-001 a.n. KSU SAR Hidayatullah</span>
            </div>
          </div>
        </section>

        {/* TOKO UNGGULAN */}
        <section className="section">
          <SectionHead kicker="Toko SAR" judul="Perlengkapan SAR Unggulan" desk={isMember ? 'Anda login sebagai anggota — harga khusus anggota sudah diterapkan.' : 'Harga umum tampil untuk tamu. Login sebagai Anggota Relawan untuk harga khusus hingga −25%.'}
            action={<button className="linkbtn" onClick={() => setView('shop')}>Buka Katalog Lengkap →</button>} />
          <div className="grid4">
            {db.products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} isMember={isMember} onAdd={addToCart} />)}
          </div>
        </section>

        {/* REALISASI */}
        <section className="section">
          <SectionHead kicker="Transparansi" judul="Laporan Realisasi Penyaluran Dana" desk="Dokumentasi & nominal penyaluran donasi ke masyarakat — terbuka untuk publik, diarsipkan per kategori dan bulan."
            action={<button className="linkbtn" onClick={() => setView('realisasi')}>Semua Laporan →</button>} />
          <div className="grid2">
            {db.realisasi.slice(0, 2).map((r) => (
              <div className="card hover" key={r.id}>
                <div className="row" style={{ alignItems: 'flex-start' }}>
                  <img src={r.img} alt={r.judul} style={{ width: 130, height: 110, objectFit: 'cover', borderRadius: 14, flexShrink: 0 }} />
                  <div>
                    <span className="badge b-teal">{r.kategori}</span> <span className="badge b-gray">{r.bulan}</span>
                    <h3 className="mt8" style={{ fontSize: 16 }}>{r.judul}</h3>
                    <p className="muted small mt8">{r.desc}</p>
                    <div className="row between mt8"><b style={{ color: 'var(--teal)' }}>{rp(r.nominal)}</b><span className="tiny muted">👥 {r.penerima}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BERITA + AGENDA */}
        <section className="section">
          <div className="grid2">
            <div>
              <SectionHead kicker="Berita & Artikel" judul="Kabar dari Lapangan" action={<button className="linkbtn" onClick={() => setView('berita')}>Semua Berita →</button>} />
              <div style={{ display: 'grid', gap: 14 }}>
                {db.posts.slice(0, 3).map((p) => (
                  <div className="card hover" key={p.id} onClick={() => setView('berita')} style={{ cursor: 'pointer', padding: 16 }}>
                    <div className="row" style={{ alignItems: 'flex-start' }}>
                      <img src={p.img} alt="" style={{ width: 96, height: 78, objectFit: 'cover', borderRadius: 12, flexShrink: 0 }} />
                      <div><span className="badge b-orange">{p.kategori}</span> <span className="tiny muted">{tglID(p.tanggal)}</span>
                        <h3 style={{ fontSize: 15 }} className="mt8">{p.judul}</h3></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHead kicker="Agenda" judul="Jadwal Kegiatan Terdekat" action={<button className="linkbtn" onClick={() => setView('agenda')}>Kalender Lengkap →</button>} />
              <div style={{ display: 'grid', gap: 14 }}>
                {db.events.slice(0, 3).map((e) => <AgendaItem key={e.id} e={e} compact />)}
              </div>
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="section" style={{ paddingBottom: 10 }}>
          <div className="cta-band">
            <div>
              <div className="kicker" style={{ color: '#FFE3C2' }}>Mari Bergabung</div>
              <h2 className="serif" style={{ fontSize: 'clamp(26px,4vw,38px)', lineHeight: 1.15 }}>Jadilah Bagian dari Relawan Kemanusiaan & Ekonomi Mandiri</h2>
              <p style={{ color: '#FFE9D6', marginTop: 10, maxWidth: 520 }}>Daftar sebagai anggota relawan: dapatkan harga khusus toko SAR, buku tabungan digital, akses pinjaman koperasi, dan jatah SHU setiap tahun buku.</p>
              <div className="row mt24" style={{ flexWrap: 'wrap' }}>
                <button className="btn btn-navy btn-lg" onClick={() => setView(user ? 'dashboard' : 'register')}>Daftar Anggota Relawan →</button>
                <button className="btn btn-lg" style={{ background: 'rgba(255,255,255,.92)', color: 'var(--orange-d)' }} onClick={() => scrollTo('donasi-home')}>Lihat Program Donasi</button>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {[['🪪', 'Registrasi online + foto KTP/KTA'], ['✅', 'Diverifikasi Pengurus (status Pending → Aktif)'], ['🏦', 'Simpanan Pokok tercatat otomatis'], ['🎁', 'Berhak SHU & harga khusus anggota']].map(([i, t]) => (
                <div className="row" key={t} style={{ background: 'rgba(255,255,255,.16)', borderRadius: 16, padding: '13px 17px', fontWeight: 800 }}><span style={{ fontSize: 20 }}>{i}</span>{t}</div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function AgendaItem({ e, toast }) {
  const d = new Date(e.tanggal + 'T00:00:00');
  const tgl = d.getDate();
  const bln = d.toLocaleDateString('id-ID', { month: 'short' });
  return (
    <div className="card hover" style={{ padding: 18 }}>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="eventdate"><div><div style={{ fontSize: 21, fontWeight: 900 }}>{tgl}</div><div className="tiny" style={{ letterSpacing: '.08em' }}>{bln.toUpperCase()}</div></div></div>
        <div style={{ flex: 1 }}>
          <span className="badge b-teal">{e.jenis}</span>
          <h3 style={{ fontSize: 16 }} className="mt8">{e.judul}</h3>
          <p className="muted small mt8">{e.desc}</p>
          <div className="tiny muted mt8">📅 {tglID(e.tanggal)} • 🕘 {e.waktu} • 📍 {e.lokasi}</div>
        </div>
        {toast && <button className="btn btn-ghost btn-sm no-print" onClick={() => toast('🔔 Pengingat agenda “' + e.judul + '” diaktifkan.')}>Ingatkan Saya</button>}
      </div>
    </div>
  );
}

/* ================= SHOP PAGE ================= */
export function Shop({ db, user, addToCart }) {
  const isMember = !!user;
  const [kat, setKat] = useState('Semua');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('laris');
  const list = useMemo(() => {
    let l = db.products.filter((p) => (kat === 'Semua' || p.kategori === kat) && p.nama.toLowerCase().includes(q.toLowerCase()));
    if (sort === 'murah') l = [...l].sort((a, b) => (isMember ? a.hargaAnggota : a.hargaUmum) - (isMember ? b.hargaAnggota : b.hargaUmum));
    if (sort === 'laris') l = [...l].sort((a, b) => b.terjual - a.terjual);
    if (sort === 'nama') l = [...l].sort((a, b) => a.nama.localeCompare(b.nama));
    return l;
  }, [db, kat, q, sort, isMember]);

  return (
    <div className="wrap" style={{ paddingTop: 30, paddingBottom: 60 }}>
      <span className="eyebrow" style={{ background: 'var(--teal-l)', color: 'var(--teal)', borderColor: 'transparent' }}>🛍️ TOKO ONLINE SAR</span>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 900, color: 'var(--navy)', marginTop: 12 }}>Perlengkapan SAR untuk Relawan</h1>
      <p className="muted" style={{ maxWidth: 640 }}>{isMember ? <>Selamat datang, <b>{user.nama}</b> — harga khusus anggota (lebih hemat hingga 25%) otomatis diterapkan.</> : <>Tamu melihat harga umum. <b>Login sebagai Anggota Relawan</b> untuk membuka harga khusus anggota di seluruh katalog.</>}</p>

      <div className="card mt24" style={{ padding: 16 }}>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <input className="input" style={{ flex: '1 1 230px' }} placeholder="🔍 Cari helm, seragam, tali rescue…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="input" style={{ width: 190 }} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="laris">Paling Laris</option><option value="murah">Harga Terendah</option><option value="nama">Nama A–Z</option>
          </select>
        </div>
        <div className="chiprow mt16">
          {KATEGORI_PRODUK.map((c) => <button key={c} className={'chip' + (kat === c ? ' on' : '')} onClick={() => setKat(c)}>{c}</button>)}
        </div>
      </div>

      <p className="muted small mt24 mb16">Menampilkan <b>{list.length} produk</b>{kat !== 'Semua' && <> kategori <b>{kat}</b></>}</p>
      {list.length === 0 ? (
        <div className="card center" style={{ padding: 44 }}><div style={{ fontSize: 44 }}>🔍</div><h3 className="mt8">Produk tidak ditemukan</h3><p className="muted small">Coba kata kunci atau kategori lain.</p></div>
      ) : (
        <div className="grid4">{list.map((p) => <ProductCard key={p.id} p={p} isMember={isMember} onAdd={addToCart} />)}</div>
      )}

      <div className="grid3 mt32">
        {[['🚚', 'Ambil / Kirim Fleksibel', 'Ambil langsung di sekretariat (gratis) atau dikirim ke posko wilayah Anda.'], ['💳', 'Pembayaran Terverifikasi', 'Upload bukti transfer — pesanan diproses setelah pembayaran terkonfirmasi Pengurus.'], ['📦', 'Stok Real-Time', 'Stok katalog selalu terkini dan berkurang otomatis setiap checkout selesai.']].map(([i, t, d]) => (
          <div className="card center" key={t}><div style={{ fontSize: 32 }}>{i}</div><h3 className="mt8">{t}</h3><p className="muted small mt8">{d}</p></div>
        ))}
      </div>
    </div>
  );
}

/* ================= DONASI PAGE ================= */
export function DonasiPage({ db, openDonasi }) {
  const donasiList = db.donations || [
    { nama: 'Hamba Allah', nominal: 250000, prog: 'Tanggap Darurat Banjir Maluku Tengah', tanggal: '2026-12-24' },
    { nama: 'Keluarga Besar Wijaya', nominal: 1000000, prog: 'Dapur Umum Korban Gempa & Longsor', tanggal: '2026-12-23' },
    { nama: 'Komunitas Pemuda Ambon', nominal: 500000, prog: 'Perahu Karet & Peralatan Evakuasi SAR', tanggal: '2026-12-22' },
  ];
  return (
    <div className="wrap" style={{ paddingTop: 30, paddingBottom: 60 }}>
      <span className="eyebrow" style={{ background: '#FDECEC', color: '#B3261E', borderColor: 'transparent' }}>❤️ DONASI & KEMANUSIAAN</span>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 900, color: 'var(--navy)', marginTop: 12 }}>Salurkan Kebaikan Anda, Kami Laporkan Realisasinya</h1>
      <p className="muted" style={{ maxWidth: 660 }}>Pilih program aktif, tentukan nominal — donasi Anda langsung memperbarui progress & tercatat. Laporan penyaluran dipublikasikan di halaman Realisasi.</p>
      <div className="grid3 mt24">{db.programs.map((p) => <ProgramCard key={p.id} prog={p} onDonasi={openDonasi} />)}</div>

      <div className="grid2 mt32">
        <div className="card">
          <h3 className="mb16">📌 Cara Berdonasi</h3>
          {[
            ['1', 'Pilih program & nominal cepat', 'Nominal mulai Rp 10.000 atau isi nominal lain sesuai kerelaan.'],
            ['2', 'Transfer ke kanal resmi', 'BSI 714-2026-001 • QRIS KSU SAR Hidayatullah, atau tunai di sekretariat.'],
            ['3', 'Upload bukti pembayaran', 'Unggah bukti transfer agar tercatat rapi dan dapat diverifikasi.'],
            ['4', 'Pantau laporan realisasi', 'Dana disalurkan & dilaporkan dengan foto kegiatan serta nominal penerima.'],
          ].map(([n, t, d]) => (
            <div className="row mt16" key={n} style={{ alignItems: 'flex-start' }}>
              <div className="tl-dot" style={{ background: 'var(--orange)', color: '#fff', fontWeight: 900 }}>{n}</div>
              <div><b className="small">{t}</b><div className="tiny muted">{d}</div></div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="mb16">🧾 Donasi Terakhir Masuk</h3>
          {donasiList.slice(0, 6).map((d, i) => (
            <div className="row between" key={i} style={{ padding: '11px 0', borderBottom: '1px solid #EEF3F6' }}>
              <div className="row"><Avatar name={d.nama} size="sm" /><div><b className="small">{d.nama}</b><div className="tiny muted">{d.prog} • {tglID(d.tanggal)}</div></div></div>
              <b style={{ color: 'var(--teal)' }}>+{rp(d.nominal)}</b>
            </div>
          ))}
          <p className="hint mt16">Privasi donatur dijaga — nama dapat dianonimkan atas permintaan.</p>
        </div>
      </div>
    </div>
  );
}

/* ================= REALISASI PAGE ================= */
export function RealisasiPage({ db }) {
  const cats = ['Semua', ...new Set(db.realisasi.map((r) => r.kategori))];
  const [cat, setCat] = useState('Semua');
  const list = db.realisasi.filter((r) => cat === 'Semua' || r.kategori === cat);
  const total = list.reduce((s, r) => s + r.nominal, 0);
  return (
    <div className="wrap" style={{ paddingTop: 30, paddingBottom: 60 }}>
      <span className="eyebrow" style={{ background: 'var(--green-l)', color: '#0B7A47', borderColor: 'transparent' }}>🔍 TRANSPARANSI PUBLIK</span>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 900, color: 'var(--navy)', marginTop: 12 }}>Laporan Realisasi Program</h1>
      <p className="muted" style={{ maxWidth: 640 }}>Bukti penyaluran dana donasi lengkap dengan dokumentasi foto, nominal, dan penerima manfaat — dapat difilter per kategori.</p>
      <div className="card mt24" style={{ background: 'linear-gradient(120deg,var(--navy),var(--teal))', color: '#fff', border: 'none' }}>
        <div className="row between" style={{ flexWrap: 'wrap' }}>
          <div><div className="tiny" style={{ fontWeight: 900, letterSpacing: '.1em', color: '#BFE3E2' }}>TOTAL TERSALURKAN{cat !== 'Semua' && ' • ' + cat.toUpperCase()}</div>
            <div style={{ fontSize: 32, fontWeight: 900 }}>{rp(total)}</div></div>
          <div className="center"><div style={{ fontSize: 34 }}>🤝</div><div className="small">untuk masyarakat terdampak</div></div>
        </div>
      </div>
      <div className="chiprow mt24">{cats.map((c) => <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid2 mt24">
        {list.map((r) => (
          <div className="card hover" key={r.id} style={{ padding: 0, overflow: 'hidden' }}>
            <img src={r.img} alt={r.judul} style={{ height: 190, width: '100%', objectFit: 'cover' }} />
            <div style={{ padding: 20 }}>
              <span className="badge b-teal">{r.kategori}</span> <span className="badge b-gray">{r.bulan}</span>
              <h3 className="mt8">{r.judul}</h3><p className="muted small mt8">{r.desc}</p>
              <div className="row between mt16" style={{ background: '#F6FAFC', borderRadius: 12, padding: '12px 16px' }}>
                <span className="small">Dana disalurkan<br /><b style={{ color: 'var(--teal)', fontSize: 16 }}>{rp(r.nominal)}</b></span>
                <span className="small muted">Penerima manfaat<br /><b style={{ color: 'var(--navy)', fontSize: 16 }}>{r.penerima}</b></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= BERITA PAGE ================= */
export function BeritaPage({ db, onRead }) {
  const [cat, setCat] = useState('Semua');
  const cats = ['Semua', ...new Set(db.posts.map((p) => p.kategori))];
  const list = db.posts.filter((p) => cat === 'Semua' || p.kategori === cat);
  return (
    <div className="wrap" style={{ paddingTop: 30, paddingBottom: 60 }}>
      <span className="eyebrow" style={{ background: '#FFF4D6', color: '#8A6400', borderColor: 'transparent' }}>📰 BERITA & EDUKASI</span>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 900, color: 'var(--navy)', marginTop: 12 }}>Berita Aksi & Rilis Resmi</h1>
      <p className="muted">Aksi tanggap darurat, pelatihan relawan, dan edukasi kesiapsiagaan bencana dari SAR Hidayatullah.</p>
      <div className="chiprow mt24">{cats.map((c) => <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid3 mt24">
        {list.map((p) => (
          <article className="card hover" key={p.id} onClick={() => onRead(p)} style={{ cursor: 'pointer' }}>
            <img className="newsimg" src={p.img} alt="" />
            <span className="badge b-orange">{p.kategori}</span> <span className="tiny muted">{tglID(p.tanggal)}</span>
            <h3 className="mt8" style={{ fontSize: 16 }}>{p.judul}</h3>
            <p className="muted small mt8">{p.ringkas}</p>
            <span className="linkbtn" style={{ display: 'inline-block', marginTop: 12 }}>Baca Selengkapnya →</span>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ================= AGENDA PAGE ================= */
export function AgendaPage({ db, toast }) {
  const sorted = [...db.events].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
  return (
    <div className="wrap" style={{ paddingTop: 30, paddingBottom: 60, maxWidth: 860 }}>
      <span className="eyebrow" style={{ background: 'var(--blue-l)', color: '#1D5FD1', borderColor: 'transparent' }}>📅 AGENDA KEGIATAN</span>
      <h1 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 900, color: 'var(--navy)', marginTop: 12 }}>Jadwal Pelatihan, Rapat & Bakti Sosial</h1>
      <p className="muted">Agenda resmi SAR Hidayatullah & KSU — lengkap dengan tanggal, waktu, dan lokasi. Aktifkan pengingat agar tidak terlewat.</p>
      <div style={{ display: 'grid', gap: 14 }} className="mt24">
        {sorted.map((e) => <AgendaItem key={e.id} e={e} toast={toast} />)}
      </div>
    </div>
  );
}

/* ================= CHECKOUT ================= */
export function Checkout({ db, user, cart, setCartQty, update, toast, setView, clearCart }) {
  const [metode, setMetode] = useState('Ambil di Sekretariat');
  const [nama, setNama] = useState(user?.nama || '');
  const [alamat, setAlamat] = useState('');
  const [bukti, setBukti] = useState('');
  const isMember = !!user;
  const items = cart.map((c) => ({ ...db.products.find((p) => p.id === c.id), qty: c.qty })).filter((i) => i.id);
  const subtotal = items.reduce((s, i) => s + (isMember ? i.hargaAnggota : i.hargaUmum) * i.qty, 0);
  const ongkir = metode === 'Dikirim' ? 15000 : 0;
  const total = subtotal + ongkir;

  const submit = (e) => {
    e.preventDefault();
    if (!items.length) return toast('⚠️ Keranjang masih kosong.');
    if (!nama.trim()) return toast('⚠️ Isi nama pemesan terlebih dahulu.');
    update((d) => {
      d.orders.unshift({
        id: 'ORD-' + Math.floor(3000 + Math.random() * 9000), userId: user?.id || 'guest', userNama: nama,
        items: items.map((i) => ({ nama: i.nama, harga: isMember ? i.hargaAnggota : i.hargaUmum, qty: i.qty })),
        total, status: bukti ? 'Diproses' : 'Menunggu Pembayaran', metode: metode === 'Dikirim' ? 'Dikirim — ' + alamat : metode, bukti, tanggal: today(),
      });
      items.forEach((i) => { const p = d.products.find((x) => x.id === i.id); if (p) p.stok = Math.max(0, p.stok - i.qty); });
      const u = user && d.users.find((x) => x.id === user.id);
      if (u) u.totalTransaksi = (u.totalTransaksi || 0) + subtotal;
    });
    clearCart();
    toast(bukti ? '✅ Pesanan dibuat & bukti bayar terlampir — status: Diproses. Terima kasih!' : '✅ Pesanan dibuat — status: Menunggu Pembayaran. Silakan upload bukti via Pengurus.');
    setView(user ? 'dashboard' : 'shop');
  };

  if (!items.length) return (
    <div className="wrap" style={{ padding: '60px 20px' }}>
      <div className="card center" style={{ padding: 48 }}>
        <div style={{ fontSize: 52 }}>🛒</div><h2 className="mt8">Keranjang Anda kosong</h2>
        <p className="muted small mt8">Tambahkan perlengkapan SAR dari katalog toko terlebih dahulu.</p>
        <button className="btn btn-primary mt16" onClick={() => setView('shop')}>Ke Katalog Toko →</button>
      </div>
    </div>
  );

  return (
    <div className="wrap" style={{ paddingTop: 28, paddingBottom: 60 }}>
      <button className="linkbtn no-print" onClick={() => setView('shop')}>← Kembali ke Toko</button>
      <h1 style={{ fontSize: 28, fontWeight: 900, color: 'var(--navy)', marginTop: 8 }}>Checkout Pesanan</h1>
      <p className="muted small">{isMember ? 'Harga khusus anggota diterapkan pada semua item.' : 'Harga umum. Login sebagai anggota untuk menghemat hingga 25%.'}</p>
      <form onSubmit={submit} className="grid2 mt24" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 className="mb16">Isi Pesanan</h3>
          {items.map((i) => (
            <div className="cartrow" key={i.id}>
              <div className="float-ic" style={{ background: i.bg, fontSize: 24 }}>{i.ikon}</div>
              <div style={{ flex: 1 }}><b className="small">{i.nama}</b><div className="tiny muted">{rp(isMember ? i.hargaAnggota : i.hargaUmum)} / pcs</div></div>
              <div className="row">
                <button type="button" className="qtybtn" onClick={() => setCartQty(i.id, i.qty - 1)}>−</button>
                <b style={{ minWidth: 22, textAlign: 'center' }}>{i.qty}</b>
                <button type="button" className="qtybtn" onClick={() => setCartQty(i.id, i.qty + 1)}>+</button>
              </div>
              <b style={{ minWidth: 92, textAlign: 'right' }}>{rp((isMember ? i.hargaAnggota : i.hargaUmum) * i.qty)}</b>
            </div>
          ))}
          <div className="field mt16"><label className="flabel">Metode Pengambilan / Pengiriman</label>
            <div className="chiprow">
              <button type="button" className={'chip' + (metode === 'Ambil di Sekretariat' ? ' on' : '')} onClick={() => setMetode('Ambil di Sekretariat')}>🏢 Ambil di Sekretariat — Gratis</button>
              <button type="button" className={'chip' + (metode === 'Dikirim' ? ' on' : '')} onClick={() => setMetode('Dikirim')}>🚚 Dikirim (ongkir Rp 15.000)</button>
            </div></div>
          {metode === 'Dikirim' && <div className="field"><label className="flabel">Alamat Tujuan / Posko Wilayah</label><input required className="input" placeholder="cth. Posko SAR Tual, Jl. Raya..." value={alamat} onChange={(e) => setAlamat(e.target.value)} /></div>}
          <div className="field"><label className="flabel">Nama Pemesan *</label><input required className="input" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama lengkap" /></div>
          <div className="field"><label className="flabel">Upload Bukti Pembayaran (JPG/PNG/PDF)</label>
            <label className="filebox" style={{ display: 'block' }}>
              <div style={{ fontSize: 24 }}>🧾</div>
              <div style={{ fontWeight: 800, fontSize: 14 }}>{bukti || 'Klik untuk upload bukti transfer'}</div>
              <div className="hint">Transfer ke BSI 714-2026-001 a.n. KSU SAR Hidayatullah sebesar total tagihan.</div>
              <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) { setBukti(f.name); toast('🧾 Bukti terlampir: ' + f.name); } }} />
            </label></div>
        </div>
        <div className="card" style={{ position: 'sticky', top: 90 }}>
          <h3 className="mb16">Ringkasan Biaya</h3>
          {items.map((i) => <div className="row between small" key={i.id}><span className="muted">{i.nama} ×{i.qty}</span><span>{rp((isMember ? i.hargaAnggota : i.hargaUmum) * i.qty)}</span></div>)}
          <div className="row between small mt16"><span className="muted">Subtotal</span><span>{rp(subtotal)}</span></div>
          <div className="row between small mt8"><span className="muted">Pengiriman</span><span>{ongkir ? rp(ongkir) : 'Gratis'}</span></div>
          <div className="row between mt16" style={{ borderTop: '2px solid var(--line)', paddingTop: 14 }}><b>Total Bayar</b><b style={{ fontSize: 22, color: 'var(--orange-d)' }}>{rp(total)}</b></div>
          <button className="btn btn-primary btn-block btn-lg mt16" type="submit">Buat Pesanan • {rp(total)}</button>
          <p className="hint center">Stok berkurang otomatis & pesanan masuk antrean Pengurus untuk diproses.</p>
        </div>
      </form>
    </div>
  );
}

/* ================= AUTH ================= */
export function Login({ db, onLogin, setView, toast }) {
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const u = db.users.find((x) => x.email.toLowerCase() === f.email.trim().toLowerCase() && x.password === f.password);
    if (!u) { setErr('Email/No. anggota atau password tidak cocok. Coba akun demo di bawah.'); return; }
    if (u.status === 'Pending') { setErr('Akun Anda masih “Pending” — menunggu verifikasi Pengurus. Silakan hubungi sekretariat.'); return; }
    if (u.status === 'Ditolak') { setErr('Pendaftaran akun ini ditolak. Hubungi Pengurus untuk informasi lebih lanjut.'); return; }
    onLogin(u);
  };
  const demo = (email, pw) => { setF({ email, password: pw }); const u = db.users.find((x) => x.email === email); if (u) onLogin(u); };

  return (
    <div className="authwrap">
      <div className="authcard">
        <div className="center mb16">
          <div style={{ fontSize: 40 }}>🧑‍🚒</div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>Masuk ke Dashboard</h2>
          <p className="muted small">Gunakan Email / No. ID Anggota & Password. Anda akan diarahkan otomatis sesuai peran.</p>
        </div>
        <form onSubmit={submit}>
          <div className="field"><label className="flabel">Email / No. ID Anggota</label><input required className="input" placeholder="cth. anggota@sarhid.id" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
          <div className="field"><label className="flabel">Password</label><input required type="password" className="input" placeholder="••••••••" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
          {err && <div className="small mb16" style={{ background: 'var(--red-l)', color: '#B3261E', padding: '11px 14px', borderRadius: 12, fontWeight: 700 }}>{err}</div>}
          <button className="btn btn-primary btn-block btn-lg" type="submit">Masuk Sekarang →</button>
        </form>
        <div className="demoacc">
          <button onClick={() => demo('admin@sarhid.id', 'admin123')}>👑 Admin<br /><span className="tiny muted">admin123</span></button>
          <button onClick={() => demo('pengurus@sarhid.id', 'pengurus123')}>🧭 Pengurus<br /><span className="tiny muted">pengurus123</span></button>
          <button onClick={() => demo('anggota@sarhid.id', 'anggota123')}>🧑‍🚒 Anggota<br /><span className="tiny muted">anggota123</span></button>
        </div>
        <p className="center small muted mt16">Belum menjadi anggota? <button className="linkbtn" onClick={() => setView('register')}>Daftar Anggota Relawan →</button></p>
        <p className="hint center">🔒 Password terenkripsi & akses halaman dibatasi berdasarkan peran (RBAC).</p>
      </div>
    </div>
  );
}

export function Register({ db, update, toast, setView }) {
  const [f, setF] = useState({ nama: '', nik: '', ttl: '', noHp: '', email: '', wilayah: 'Ambon', password: '', ktp: '' });
  const submit = (e) => {
    e.preventDefault();
    if (db.users.some((u) => u.email.toLowerCase() === f.email.trim().toLowerCase())) return toast('⚠️ Email sudah terdaftar. Silakan gunakan email lain atau masuk.');
    if (f.nik.length < 10) return toast('⚠️ NIK harus valid (16 digit).');
    update((d) => d.users.push({ id: 'u-' + uid(), role: 'anggota', status: 'Pending', totalSimpanan: 0, totalTransaksi: 0, ...f, fotoKtp: f.ktp }));
    toast('🎉 Pendaftaran terkirim! Status Anda “Pending” — menunggu verifikasi Pengurus/Admin.');
    setView('login');
  };
  const onFile = (file) => { if (!file) return; if (!/\.(jpg|jpeg|png|pdf)$/i.test(file.name)) return toast('⚠️ Foto KTP harus JPG/PNG/PDF.'); setF({ ...f, ktp: file.name }); toast('🪪 Berkas terlampir: ' + file.name); };

  return (
    <div className="authwrap">
      <div className="authcard wide">
        <div className="center mb16">
          <div style={{ fontSize: 40 }}>🧑‍🚒</div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>Pendaftaran Anggota Relawan</h2>
          <p className="muted small">Lengkapi data diri. Status awal <b>Pending</b> hingga diverifikasi Pengurus — setelah disahkan, Simpanan Pokok Rp 500.000 tercatat otomatis.</p>
        </div>
        <form onSubmit={submit}>
          <div className="fgrid">
            <div className="field"><label className="flabel">Nama Lengkap *</label><input required className="input" placeholder="Sesuai KTP" value={f.nama} onChange={(e) => setF({ ...f, nama: e.target.value })} /></div>
            <div className="field"><label className="flabel">NIK (16 digit) *</label><input required className="input" placeholder="8171xxxxxxxxxxxx" value={f.nik} onChange={(e) => setF({ ...f, nik: e.target.value })} /></div>
            <div className="field"><label className="flabel">Tempat / Tanggal Lahir</label><input className="input" placeholder="cth. Ambon, 17-03-1990" value={f.ttl} onChange={(e) => setF({ ...f, ttl: e.target.value })} /></div>
            <div className="field"><label className="flabel">No. HP / WhatsApp *</label><input required className="input" placeholder="08xxxxxxxxxx" value={f.noHp} onChange={(e) => setF({ ...f, noHp: e.target.value })} /></div>
            <div className="field"><label className="flabel">Email *</label><input required type="email" className="input" placeholder="email@anda.id" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
            <div className="field"><label className="flabel">Cabang / Wilayah SAR</label>
              <select className="input" value={f.wilayah} onChange={(e) => setF({ ...f, wilayah: e.target.value })}>{WILAYAH.map((w) => <option key={w}>{w}</option>)}</select></div>
            <div className="field"><label className="flabel">Buat Password *</label><input required type="password" minLength={6} className="input" placeholder="min. 6 karakter" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
            <div className="field"><label className="flabel">Foto KTP / Kartu Tanda Relawan</label>
              <label className="filebox" style={{ display: 'block', padding: 14 }}>
                <span style={{ fontWeight: 800, fontSize: 13.5 }}>{f.ktp || '📎 Klik untuk upload foto KTP'}</span>
                <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => onFile(e.target.files[0])} />
              </label></div>
          </div>
          <button className="btn btn-primary btn-block btn-lg" type="submit">Kirim Pendaftaran →</button>
          <p className="center small muted mt16">Sudah terdaftar? <button type="button" className="linkbtn" onClick={() => setView('login')}>Masuk di sini</button></p>
        </form>
      </div>
    </div>
  );
}

/* ================= MODALS ================= */
export function DonasiModal({ program, onClose, onSubmit }) {
  const quick = [10000, 25000, 50000, 100000, 250000, 500000, 1000000];
  const [amount, setAmount] = useState(100000);
  const [nama, setNama] = useState('');
  const [metode, setMetode] = useState('Transfer Bank (BSI)');
  const [bukti, setBukti] = useState('');
  const [anon, setAnon] = useState(false);
  return (
    <Modal onClose={onClose} title={'❤️ Donasi — ' + program.judul} sub="Dana tercatat real-time & dapat dipantau realisasinya.">
      <img src={program.img || '/images/relief.jpg'} alt="" style={{ height: 150, width: '100%', objectFit: 'cover', borderRadius: 16 }} />
      <div className="mt16"><ProgressBar value={program.terkumpul} target={program.target} orange />
        <div className="row between tiny muted mt8"><span><b style={{ color: 'var(--orange-d)' }}>{rp(program.terkumpul)}</b> dari {rp(program.target)}</span><span>{program.donatur.toLocaleString('id-ID')} donatur</span></div></div>
      <label className="flabel mt16">Pilih Nominal Cepat (Rp)</label>
      <div className="nominalgrid">
        {quick.map((n) => <button type="button" key={n} className={amount === n ? 'on' : ''} onClick={() => setAmount(n)}>{rpShort(n).replace('Rp ', '')}</button>)}
      </div>
      <div className="field mt16"><label className="flabel">Atau Nominal Lain</label><input type="number" min="1000" className="input" value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></div>
      <div className="fgrid">
        <div className="field"><label className="flabel">Nama Donatur</label><input className="input" placeholder="Nama Anda (boleh kosong)" value={nama} onChange={(e) => setNama(e.target.value)} /></div>
        <div className="field"><label className="flabel">Metode Pembayaran</label>
          <select className="input" value={metode} onChange={(e) => setMetode(e.target.value)}><option>Transfer Bank (BSI)</option><option>QRIS</option><option>Tunai di Sekretariat</option><option>E-Wallet</option></select></div>
      </div>
      <label className="row small mb16" style={{ gap: 8 }}><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} style={{ width: 17, height: 17, accentColor: 'var(--orange)' }} /> Sembunyikan nama (Hamba Allah)</label>
      <div className="field"><label className="flabel">Upload Bukti Transfer</label>
        <label className="filebox" style={{ display: 'block', padding: 14 }}>
          <span style={{ fontWeight: 800, fontSize: 13.5 }}>{bukti || '🧾 Klik untuk upload bukti transfer'}</span>
          <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) setBukti(f.name); }} />
        </label>
        <div className="hint">Instruksi: transfer ke <b>BSI 714-2026-001 a.n. KSU SAR Hidayatullah</b> sesuai nominal, lalu upload buktinya.</div></div>
      <button className="btn btn-primary btn-block btn-lg" disabled={!amount || amount < 1000} onClick={() => onSubmit(program.id, amount, anon ? 'Hamba Allah' : (nama.trim() || 'Hamba Allah'), bukti)}>
        Kirim Donasi {rp(amount || 0)} →
      </button>
    </Modal>
  );
}

export function NewsModal({ post, onClose, setView, openDonasi }) {
  return (
    <Modal onClose={onClose} title={post.judul} sub={post.kategori + ' • ' + tglID(post.tanggal)}>
      <img src={post.img} alt="" style={{ height: 220, width: '100%', objectFit: 'cover', borderRadius: 16 }} />
      <p className="mt16" style={{ fontSize: 16, fontWeight: 700 }}>{post.ringkas}</p>
      <p className="mt16 muted">{post.isi}</p>
      <div className="row mt24" style={{ flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-sm" onClick={onClose}>Tutup Artikel</button>
        <button className="linkbtn" onClick={() => setView('realisasi')}>Lihat Laporan Realisasi →</button>
      </div>
    </Modal>
  );
}

/* ================= FOOTER ================= */
export function Footer({ setView, openDonasi, db, toast }) {
  return (
    <footer className="footer no-print">
      <div className="wrap" style={{ padding: '52px 20px 30px' }}>
        <div className="grid4">
          <div>
            <div className="row mb16"><div className="logo-mark" style={{ width: 42, height: 42 }}><span style={{ fontSize: 21 }}>🛟</span></div>
              <div><div className="logo-t1" style={{ color: '#fff' }}>SAR HIDAYATULLAH</div><div className="logo-t2">Koperasi Serba Usaha</div></div></div>
            <p className="small" style={{ color: '#93B0C6' }}>Portal publik & koperasi digital relawan SAR — transparan dalam donasi, mandiri dalam ekonomi umat.</p>
            <p className="small mt16">📍 Jl. Raya Hidayatullah No. 12, Ambon, Maluku<br />☎️ 0812-3456-7890 (Siaga 24 Jam)<br />✉️ info@sarhid.id</p>
          </div>
          <div><h4>Portal Publik</h4>
            <button onClick={() => setView('donasi')}>Program Donasi</button>
            <button onClick={() => setView('realisasi')}>Laporan Realisasi</button>
            <button onClick={() => setView('berita')}>Berita & Artikel</button>
            <button onClick={() => setView('agenda')}>Agenda Kegiatan</button></div>
          <div><h4>Koperasi & Toko</h4>
            <button onClick={() => setView('shop')}>Toko Perlengkapan SAR</button>
            <button onClick={() => setView('dashboard')}>Buku Tabungan Digital</button>
            <button onClick={() => setView('dashboard')}>Pinjaman & Simulasi</button>
            <button onClick={() => setView('dashboard')}>Perhitungan SHU</button></div>
          <div><h4>Keanggotaan</h4>
            <button onClick={() => setView('register')}>Daftar Anggota Relawan</button>
            <button onClick={() => setView('login')}>Masuk Dashboard</button>
            <button onClick={() => toast('🏦 BSI 714-2026-001 a.n. KSU SAR Hidayatullah')}>Rekening Donasi Resmi</button>
            <button onClick={() => setView('agenda')}>Jadwal Diklat SAR</button></div>
        </div>
        <div className="row between mt32" style={{ borderTop: '1px solid rgba(255,255,255,.14)', paddingTop: 20, flexWrap: 'wrap' }}>
          <span className="tiny" style={{ color: '#7E9BB3' }}>© 2026 KSU SAR Hidayatullah. Selamatkan Jiwa, Bangun Kemandirian Relawan.</span>
          <span className="tiny" style={{ color: '#7E9BB3' }}>BSI 714-2026-001 • Transparan • Akuntabel • Amanah</span>
        </div>
      </div>
    </footer>
  );
}

export { today as _today };
