import React, { useMemo, useState } from 'react';
import { rp, rpShort, tglID, simulasi, hitungSHU, downloadCSV, today, uid, initials } from '../utils.js';
import { Badge, StatCard, EmptyState, ProgressBar, Avatar } from '../components/ui.jsx';

const JENIS = ['Simpanan Pokok', 'Simpanan Wajib', 'Simpanan Sukarela'];
const STATUS_ORDER = ['Menunggu Pembayaran', 'Diproses', 'Dikirim', 'Selesai'];
const STATUS_LOAN = ['Pending', 'Diverifikasi Pengurus', 'Perlu Revisi', 'Disetujui', 'Aktif', 'Ditolak', 'Lunas'];

/* ================= RINGKASAN ================= */
function Ringkasan({ db, user, goTab, openDonasi }) {
  const mySav = db.savings.filter((s) => s.userId === user.id);
  const byJenis = JENIS.map((j) => {
    const rows = mySav.filter((s) => s.jenis === j).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    return { jenis: j, saldo: rows.length ? rows[rows.length - 1].saldo : 0 };
  });
  const totalSimp = byJenis.reduce((s, x) => s + x.saldo, 0);
  const myLoans = db.loans.filter((l) => l.userId === user.id);
  const activeLoan = myLoans.find((l) => l.status === 'Aktif');
  const shuMine = hitungSHU(db.users, db.shuSettings).find((x) => x.user.id === user.id);
  const myOrders = db.orders.filter((o) => o.userId === user.id);

  return (
    <div>
      <div className="row between" style={{ flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>Assalamu’alaikum, {user.nama.split(' ')[0]} 👋</h2>
          <p className="muted small">Berikut ringkasan koperasi & aktivitas SAR Anda sebagai <b>{user.role === 'anggota' ? 'Anggota Relawan' : user.role === 'pengurus' ? 'Pengurus Koperasi' : 'Super Admin'}</b> — {user.wilayah}.</p>
        </div>
        <span className="badge b-green">● Akun Aktif</span>
      </div>

      <div className="grid4 mt16">
        <StatCard ikon="🏦" bg="#E6F4F3" judul="Total Simpanan" nilai={rpShort(totalSimp)} sub={byJenis.map((b) => `${b.jenis.replace('Simpanan ', '')}: ${rpShort(b.saldo)}`).join(' • ')} />
        <StatCard ikon="💸" bg="#FFEDE4" judul="Pinjaman Aktif" nilai={activeLoan ? rpShort(activeLoan.nominal) : '—'} sub={activeLoan ? `${activeLoan.dibayar}/${activeLoan.tenor} angsuran terbayar` : 'Tidak ada pinjaman berjalan'} />
        <StatCard ikon="🎁" bg="#FFF4D6" judul={`Estimasi SHU ${db.shuSettings.tahun}`} nilai={shuMine ? rpShort(shuMine.total) : '—'} sub={shuMine ? `Jasa modal ${rpShort(shuMine.jasaModal)} + usaha ${rpShort(shuMine.jasaUsaha)}` : 'Belum tersedia'} />
        <StatCard ikon="🛍️" bg="#E8F0FE" judul="Pesanan Saya" nilai={myOrders.length + ' pesanan'} sub={myOrders.length ? 'Terakhir: ' + myOrders[0].status : 'Belum pernah belanja di toko'} />
      </div>

      <div className="grid2 mt16">
        <div className="card">
          <div className="row between mb16"><h3>📖 Saldo per Jenis Simpanan</h3><button className="linkbtn" onClick={() => goTab('tabungan')}>Buka Buku Tabungan →</button></div>
          {byJenis.map((b) => (
            <div key={b.jenis} className="row between" style={{ padding: '10px 0', borderBottom: '1px solid #EEF3F6' }}>
              <span style={{ fontWeight: 700 }}>{b.jenis}</span><b style={{ color: 'var(--navy)' }}>{rp(b.saldo)}</b>
            </div>
          ))}
          <div className="row between mt8"><span className="muted">Total</span><b style={{ color: 'var(--teal)', fontSize: 18 }}>{rp(totalSimp)}</b></div>
        </div>

        <div className="card">
          <div className="row between mb16"><h3>💸 Pinjaman Berjalan</h3><button className="linkbtn" onClick={() => goTab('pinjaman')}>Simulasi & Ajukan →</button></div>
          {activeLoan ? (
            <div>
              <div className="row between"><span className="muted small">{activeLoan.id} • Tenor {activeLoan.tenor} bulan • Bunga {activeLoan.bunga}%/bln</span><Badge>Aktif</Badge></div>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--navy)' }} className="mt8">{rp(activeLoan.nominal)}</div>
              <p className="muted small">{activeLoan.tujuan}</p>
              <div className="mt16"><ProgressBar value={activeLoan.dibayar} target={activeLoan.tenor} /></div>
              <p className="small mt8">Terbayar <b>{activeLoan.dibayar} dari {activeLoan.tenor} bulan</b> — {rp(simulasi(activeLoan.nominal, activeLoan.tenor, activeLoan.bunga).perBulan)}/bulan</p>
            </div>
          ) : (
            <p className="muted small">Anda tidak memiliki pinjaman aktif. Gunakan kalkulator simulasi untuk melihat estimasi angsuran sebelum mengajukan.</p>
          )}
        </div>
      </div>

      <div className="grid3 mt16">
        {[
          { ikon: '❤️', bg: '#FDECEC', t: 'Donasi Kemanusiaan', d: 'Salurkan donasi ke program bencana aktif dengan laporan realisasi transparan.', btn: 'Donasi Sekarang', fn: () => openDonasi(db.programs[0]) },
          { ikon: '🛒', bg: '#E6F4F3', t: 'Belanja Perlengkapan SAR', d: 'Harga khusus anggota untuk seragam, helm, tali rescue, dan logistik lapangan.', btn: 'Ke Toko SAR', fn: () => goTab('belanja') },
          { ikon: '📄', bg: '#FFF4D6', t: 'Ajukan Pinjaman Koperasi', d: 'Pengajuan dengan proposal, bunga jasa rendah, dan jadwal angsuran otomatis.', btn: 'Simulasi Pinjaman', fn: () => goTab('pinjaman') },
        ].map((c) => (
          <div className="card hover" key={c.t}>
            <div className="svc-ic" style={{ background: c.bg }}>{c.ikon}</div>
            <h3>{c.t}</h3><p className="muted small mt8">{c.d}</p>
            <button className="btn btn-ghost btn-sm mt16" onClick={c.fn}>{c.btn} →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= BUKU TABUNGAN ================= */
function Tabungan({ db, user, update, toast }) {
  const isStaff = user.role !== 'anggota';
  const anggotaList = db.users.filter((u) => u.role === 'anggota' && u.status === 'Aktif');
  const [selId, setSelId] = useState(user.id);
  const target = isStaff ? db.users.find((u) => u.id === selId) || user : user;
  const rows = useMemo(
    () => db.savings.filter((s) => s.userId === target.id).sort((a, b) => a.tanggal.localeCompare(b.tanggal)),
    [db, target.id]
  );
  const byJenis = JENIS.map((j) => {
    const r = rows.filter((s) => s.jenis === j);
    return { jenis: j, saldo: r.length ? r[r.length - 1].saldo : 0, mutasi: r.length };
  });
  const total = byJenis.reduce((s, x) => s + x.saldo, 0);

  // form input (staff)
  const [f, setF] = useState({ userId: '', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: '', keterangan: '', tanggal: today() });

  const submitTxn = (e) => {
    e.preventDefault();
    const nominal = Number(f.nominal);
    if (!f.userId || !nominal || nominal <= 0) return toast('⚠️ Pilih anggota dan isi nominal dengan benar.');
    update((d) => {
      const own = d.savings.filter((s) => s.userId === f.userId && s.jenis === f.jenis).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
      const prev = own.length ? own[own.length - 1].saldo : 0;
      const saldo = f.tipe === 'SETOR' ? prev + nominal : prev - nominal;
      if (saldo < 0) return;
      d.savings.push({ id: 's' + uid(), userId: f.userId, tanggal: f.tanggal || today(), jenis: f.jenis, tipe: f.tipe, nominal, saldo, keterangan: f.keterangan || (f.tipe === 'SETOR' ? 'Setoran anggota' : 'Penarikan anggota') });
      const u = d.users.find((x) => x.id === f.userId);
      if (u) u.totalSimpanan = Math.max(0, (u.totalSimpanan || 0) + (f.tipe === 'SETOR' ? nominal : -nominal));
    });
    toast('✅ Transaksi simpanan tercatat & saldo otomatis diperbarui.');
    setF({ userId: '', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: '', keterangan: '', tanggal: today() });
  };

  return (
    <div>
      <div className="row between" style={{ flexWrap: 'wrap' }}>
        <div><h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>📖 Buku Tabungan Digital</h2><p className="muted small">Mutasi kronologis simpanan pokok, wajib & sukarela — dapat dicetak sebagai arsip.</p></div>
        <button className="btn btn-navy btn-sm no-print" onClick={() => window.print()}>🖨️ Cetak / Simpan PDF</button>
      </div>

      {isStaff && (
        <div className="field mt16" style={{ maxWidth: 380 }}>
          <label className="flabel">Lihat buku tabungan anggota</label>
          <select className="input" value={selId} onChange={(e) => setSelId(e.target.value)}>
            {anggotaList.map((u) => <option key={u.id} value={u.id}>{u.nama} — {u.wilayah}</option>)}
          </select>
        </div>
      )}

      <div className="grid3 mt16">
        {byJenis.map((b) => (
          <div className="statcard" key={b.jenis}>
            <div className="tiny muted" style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.06em' }}>{b.jenis}</div>
            <b style={{ fontSize: 20 }}>{rp(b.saldo)}</b>
            <div className="muted tiny">{b.mutasi} transaksi tercatat</div>
          </div>
        ))}
      </div>

      <div className="passbook mt16">
        <div className="pass-head">
          <div className="row between" style={{ flexWrap: 'wrap' }}>
            <div className="row">
              <Avatar name={target.nama} />
              <div><div style={{ fontWeight: 900 }}>{target.nama}</div><div className="small" style={{ color: '#BFE3E2' }}>ID Anggota: KSU-{target.id.replace('u-', '').toUpperCase()} • {target.wilayah}</div></div>
            </div>
            <div style={{ textAlign: 'right' }}><div className="tiny" style={{ color: '#BFE3E2', fontWeight: 800 }}>TOTAL SALDO</div><div style={{ fontSize: 24, fontWeight: 900 }}>{rp(total)}</div></div>
          </div>
        </div>
        <div className="tblwrap" style={{ border: 'none', borderRadius: 0 }}>
          <table>
            <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th className="num">Debit (Tarik)</th><th className="num">Kredit (Setor)</th><th className="num">Saldo</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={6} className="center muted">Belum ada mutasi.</td></tr>}
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>{tglID(r.tanggal)}</td>
                  <td>{r.keterangan}</td>
                  <td><span className="badge b-teal">{r.jenis.replace('Simpanan ', '')}</span></td>
                  <td className="num neg">{r.tipe === 'TARIK' ? rp(r.nominal) : '—'}</td>
                  <td className="num pos">{r.tipe === 'SETOR' ? rp(r.nominal) : '—'}</td>
                  <td className="num" style={{ fontWeight: 800 }}>{rp(r.saldo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '14px 20px' }} className="row between">
          <span className="tiny muted">Dokumen elektronik KSU SAR Hidayatullah • Berlaku sebagai bukti mutasi simpanan</span>
          <button className="btn btn-ghost btn-sm no-print" onClick={() => downloadCSV(`buku-tabungan-${target.nama}.csv`, [['Tanggal', 'Keterangan', 'Jenis', 'Debit', 'Kredit', 'Saldo'], ...rows.map((r) => [r.tanggal, r.keterangan, r.jenis, r.tipe === 'TARIK' ? r.nominal : '', r.tipe === 'SETOR' ? r.nominal : '', r.saldo])])}>⬇ Unduh CSV</button>
        </div>
      </div>

      {isStaff && (
        <form className="card mt16 no-print" onSubmit={submitTxn}>
          <h3 className="mb16">➕ Input Setoran / Penarikan (Pengurus & Admin)</h3>
          <div className="fgrid">
            <div className="field"><label className="flabel">Anggota *</label>
              <select className="input" required value={f.userId} onChange={(e) => setF({ ...f, userId: e.target.value })}>
                <option value="">— Pilih anggota —</option>
                {anggotaList.map((u) => <option key={u.id} value={u.id}>{u.nama} ({u.wilayah})</option>)}
              </select></div>
            <div className="field"><label className="flabel">Tanggal</label><input type="date" className="input" value={f.tanggal} onChange={(e) => setF({ ...f, tanggal: e.target.value })} /></div>
            <div className="field"><label className="flabel">Jenis Simpanan</label>
              <select className="input" value={f.jenis} onChange={(e) => setF({ ...f, jenis: e.target.value })}>{JENIS.map((j) => <option key={j}>{j}</option>)}</select></div>
            <div className="field"><label className="flabel">Tipe Transaksi</label>
              <select className="input" value={f.tipe} onChange={(e) => setF({ ...f, tipe: e.target.value })}><option value="SETOR">Setor (Kredit +)</option><option value="TARIK">Tarik (Debit −)</option></select></div>
            <div className="field"><label className="flabel">Nominal (Rp) *</label><input type="number" min="1000" step="500" className="input" required placeholder="cth. 150000" value={f.nominal} onChange={(e) => setF({ ...f, nominal: e.target.value })} /></div>
            <div className="field"><label className="flabel">Keterangan</label><input className="input" placeholder="cth. Iuran wajib Januari 2027" value={f.keterangan} onChange={(e) => setF({ ...f, keterangan: e.target.value })} /></div>
          </div>
          <button className="btn btn-teal" type="submit">💾 Simpan Transaksi & Perbarui Saldo</button>
        </form>
      )}
    </div>
  );
}

/* ================= PINJAMAN + SIMULASI ================= */
function Pinjaman({ db, user, update, toast }) {
  const [nominal, setNominal] = useState(5000000);
  const [tenor, setTenor] = useState(12);
  const bunga = db.shuSettings.bungaPinjaman || 1.2;
  const sim = simulasi(nominal, tenor, bunga);
  const [form, setForm] = useState({ nominal: 5000000, tenor: 12, tujuan: '', proposal: '' });
  const isAnggota = user.role === 'anggota';
  const myLoans = db.loans.filter((l) => (isAnggota ? l.userId === user.id : true)).sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  const submit = (e) => {
    e.preventDefault();
    if (!isAnggota) return toast('ℹ️ Pengajuan dilakukan dari akun Anggota Relawan.');
    if (!form.tujuan.trim()) return toast('⚠️ Isi tujuan penggunaan dana terlebih dahulu.');
    update((d) => {
      d.loans.unshift({ id: 'LN-' + Math.floor(100 + Math.random() * 900), userId: user.id, userNama: user.nama, nominal: Number(form.nominal), tenor: Number(form.tenor), bunga: d.shuSettings.bungaPinjaman, tujuan: form.tujuan, proposal: form.proposal || '', status: 'Pending', catatan: '', tanggal: today(), dibayar: 0 });
    });
    toast('✅ Pengajuan pinjaman terkirim! Status: Pending — menunggu verifikasi Pengurus.');
    setForm({ nominal: 5000000, tenor: 12, tujuan: '', proposal: '' });
  };

  const simForm = simulasi(form.nominal || 0, form.tenor, bunga);
  const onFile = (file) => {
    if (!file) return;
    const ok = /\.(pdf|docx|jpg|jpeg|png)$/i.test(file.name);
    if (!ok) return toast('⚠️ Format proposal harus PDF, DOCX, atau JPG/PNG.');
    setForm({ ...form, proposal: file.name });
    toast('📎 Proposal terlampir: ' + file.name);
  };

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>💸 Pinjaman & Simulasi</h2>
      <p className="muted small">Simulasikan angsuran secara real-time, lalu ajukan pinjaman dengan proposal. Alur: <b>Pending → Diverifikasi Pengurus → Disetujui Admin → Angsuran otomatis terbentuk</b>.</p>

      <div className="grid2 mt16">
        <div className="card">
          <h3 className="mb16">🧮 Kalkulator Simulasi Pinjaman</h3>
          <label className="flabel">Nominal Pinjaman — <span style={{ color: 'var(--orange-d)' }}>{rp(nominal)}</span></label>
          <input type="range" min="500000" max="50000000" step="250000" value={nominal} onChange={(e) => setNominal(Number(e.target.value))} />
          <input type="number" className="input mt8" min="0" value={nominal} onChange={(e) => setNominal(Number(e.target.value))} />
          <div className="hint">Geser slider atau ketik nominal. Jasa flat {bunga}%/bulan (diatur Admin).</div>
          <label className="flabel mt16">Tenor (bulan)</label>
          <div className="chiprow">
            {[3, 6, 12, 24].map((t) => (
              <button type="button" key={t} className={'chip' + (tenor === t ? ' on' : '')} onClick={() => setTenor(t)}>{t} bulan</button>
            ))}
          </div>
          <div style={{ background: 'var(--teal-l)', borderRadius: 16, padding: 18 }} className="mt24">
            <div className="tiny" style={{ fontWeight: 900, letterSpacing: '.08em', color: 'var(--teal)' }}>ESTIMASI ANGSURAN / BULAN</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: 'var(--navy)' }}>{rp(sim.perBulan)}</div>
            <div className="small muted">Pokok {rp(sim.pokok)} + Jasa {rp(sim.jasa)} ({bunga}% × {rp(Number(nominal) || 0)})</div>
            <div className="row between mt16" style={{ borderTop: '1px solid #CBE7E4', paddingTop: 12 }}>
              <span className="small">Total jasa selama tenor</span><b>{rp(sim.totalJasa)}</b>
            </div>
            <div className="row between mt8"><span className="small">Total pengembalian</span><b style={{ color: 'var(--navy)' }}>{rp(sim.totalBayar)}</b></div>
          </div>
          <button className="btn btn-primary btn-block mt16" onClick={() => { setForm({ ...form, nominal, tenor }); document.getElementById('form-pinjam')?.scrollIntoView({ behavior: 'smooth' }); }}>Pakai Hasil Simulasi Ini ↓</button>
        </div>

        <form className="card" id="form-pinjam" onSubmit={submit}>
          <h3 className="mb16">📄 Formulir Pengajuan Pinjaman</h3>
          <div className="fgrid">
            <div className="field"><label className="flabel">Jumlah Pinjaman (Rp)</label><input type="number" min="500000" step="50000" className="input" value={form.nominal} onChange={(e) => setForm({ ...form, nominal: e.target.value })} /></div>
            <div className="field"><label className="flabel">Tenor</label>
              <select className="input" value={form.tenor} onChange={(e) => setForm({ ...form, tenor: Number(e.target.value) })}>{[3, 6, 12, 24].map((t) => <option key={t} value={t}>{t} bulan</option>)}</select></div>
          </div>
          <div className="field"><label className="flabel">Tujuan Penggunaan Dana *</label>
            <textarea className="input" rows={3} placeholder="cth. Modal usaha warung kopi, biaya pendidikan anak, renovasi rumah…" value={form.tujuan} onChange={(e) => setForm({ ...form, tujuan: e.target.value })} /></div>
          <div className="field"><label className="flabel">Upload Proposal Pengajuan (PDF/DOCX/JPG)</label>
            <label className="filebox" style={{ display: 'block' }}>
              <div style={{ fontSize: 26 }}>📎</div>
              <div style={{ fontWeight: 800, fontSize: 14 }}>{form.proposal || 'Klik untuk memilih berkas proposal'}</div>
              <div className="hint">Rincian kebutuhan / rencana usaha. Maks. format PDF, DOCX, JPG.</div>
              <input type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" className="hidden" onChange={(e) => onFile(e.target.files[0])} />
            </label></div>
          <div className="row between" style={{ background: '#F6FAFC', borderRadius: 12, padding: '12px 16px' }}>
            <span className="small muted">Estimasi angsuran Anda</span><b style={{ color: 'var(--navy)' }}>{rp(simForm.perBulan)}/bln × {form.tenor}</b>
          </div>
          <button className="btn btn-navy btn-block mt16" type="submit">🚀 Ajukan Pinjaman</button>
          {!isAnggota && <p className="hint center">Mode Pengurus/Admin: pengajuan dibuat dari akun Anggota. Anda dapat memverifikasi pengajuan di tab “Verifikasi Pinjaman”.</p>}
        </form>
      </div>

      <h3 className="mt32 mb16">{isAnggota ? 'Riwayat Pengajuan Saya' : 'Semua Pengajuan Pinjaman'}</h3>
      <div style={{ display: 'grid', gap: 14 }}>
        {myLoans.length === 0 && <EmptyState ikon="📭" judul="Belum ada pengajuan" teks="Pengajuan pinjaman Anda akan muncul di sini beserta status verifikasinya." />}
        {myLoans.map((l) => {
          const s = simulasi(l.nominal, l.tenor, l.bunga);
          const pct = l.tenor ? Math.round((l.dibayar / l.tenor) * 100) : 0;
          return (
            <div className="card" key={l.id}>
              <div className="row between" style={{ flexWrap: 'wrap' }}>
                <div>
                  <b style={{ color: 'var(--navy)' }}>{l.id}</b> <span className="muted small">• {tglID(l.tanggal)}{!isAnggota && ' • ' + l.userNama}</span>
                  <div style={{ fontSize: 20, fontWeight: 900 }}>{rp(l.nominal)} <span className="muted" style={{ fontSize: 13, fontWeight: 700 }}>× {l.tenor} bulan • {rp(s.perBulan)}/bln</span></div>
                </div>
                <Badge>{l.status}</Badge>
              </div>
              <p className="small muted mt8">“{l.tujuan}” {l.proposal && <>• 📎 {l.proposal}</>}</p>
              {l.status === 'Aktif' && (
                <div className="mt16"><ProgressBar value={l.dibayar} target={l.tenor} /><p className="tiny muted mt8">Angsuran terbayar {l.dibayar}/{l.tenor} ({pct}%) — total kembali {rp(s.totalBayar)}</p></div>
              )}
              {l.catatan && <div className="small mt8" style={{ background: '#F6FAFC', padding: '10px 14px', borderRadius: 12 }}><b>Catatan Pengurus/Admin:</b> {l.catatan}</div>}
              <div className="timeline mt16">
                {['Pending', 'Diverifikasi Pengurus', 'Disetujui'].map((step, i) => {
                  const done = (STATUS_LOAN.indexOf(l.status) >= STATUS_LOAN.indexOf(step)) || l.status === 'Aktif';
                  const rejected = ['Ditolak', 'Perlu Revisi'].includes(l.status);
                  return (
                    <div className="tl-item" key={step} style={{ paddingBottom: i === 2 ? 0 : 14 }}>
                      <div className="tl-dot" style={{ background: rejected ? 'var(--red-l)' : done ? 'var(--green-l)' : '#EDF2F5' }}>{rejected ? '!' : done ? '✓' : i + 1}</div>
                      <div><b className="small">{step}</b><div className="tiny muted">{done ? 'Selesai' : 'Menunggu tahap sebelumnya'}</div></div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= PESANAN SAYA ================= */
function PesananSaya({ db, user, goShop }) {
  const isStaff = user.role !== 'anggota';
  const orders = (isStaff ? db.orders : db.orders.filter((o) => o.userId === user.id)).slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  return (
    <div>
      <div className="row between" style={{ flexWrap: 'wrap' }}>
        <div><h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>🛍️ {isStaff ? 'Pesanan Toko' : 'Pesanan Saya'}</h2><p className="muted small">Status: Menunggu Pembayaran → Diproses → Dikirim → Selesai.</p></div>
        <button className="btn btn-primary btn-sm" onClick={goShop}>+ Belanja Lagi</button>
      </div>
      <div style={{ display: 'grid', gap: 14 }} className="mt16">
        {orders.length === 0 && <EmptyState ikon="🛒" judul="Belum ada pesanan" teks="Belanja perlengkapan SAR dengan harga khusus anggota di toko kami." />}
        {orders.map((o) => (
          <div className="card" key={o.id}>
            <div className="row between" style={{ flexWrap: 'wrap' }}>
              <div><b style={{ color: 'var(--navy)' }}>{o.id}</b> <span className="muted small">• {tglID(o.tanggal)} • {o.userNama}</span>
                <div className="small mt8">{o.items.map((i) => `${i.nama} ×${i.qty}`).join(', ')}</div>
                <div className="tiny muted">{o.metode}{o.bukti ? ' • Bukti: ' + o.bukti : ' • Belum upload bukti bayar'}</div></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: 900, fontSize: 18 }}>{rp(o.total)}</div><Badge>{o.status}</Badge></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= SHU ANGGOTA ================= */
function ShuAnggota({ db, user }) {
  const all = hitungSHU(db.users, db.shuSettings);
  const mine = all.find((x) => x.user.id === user.id);
  const rank = mine ? all.findIndex((x) => x.user.id === user.id) + 1 : '-';
  const st = db.shuSettings;
  if (!mine) return <EmptyState ikon="🎁" judul="SHU belum tersedia" teks="SHU dihitung untuk anggota berstatus Aktif pada akhir tahun buku." />;
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>🎁 SHU Saya — Tahun Buku {st.tahun}</h2>
      <p className="muted small">Total SHU koperasi <b>{rp(st.totalShu)}</b>, dibagikan proporsional berdasarkan simpanan (jasa modal {st.alokasi.jasaModal}%) dan transaksi (jasa usaha {st.alokasi.jasaUsaha}%).</p>
      <div className="grid3 mt16">
        <StatCard ikon="🎁" bg="#FFF4D6" judul="Total SHU Anda" nilai={rp(mine.total)} sub={`Peringkat ${rank} dari ${all.length} anggota`} />
        <StatCard ikon="🏦" bg="#E6F4F3" judul="Jasa Modal" nilai={rp(mine.jasaModal)} sub={`Dari simpanan ${rp(mine.user.totalSimpanan)}`} />
        <StatCard ikon="🛍️" bg="#FFEDE4" judul="Jasa Usaha" nilai={rp(mine.jasaUsaha)} sub={`Dari transaksi ${rp(mine.user.totalTransaksi)}`} />
      </div>
      <div className="card mt16">
        <h3 className="mb16">🧮 Rincian Perhitungan Anda</h3>
        <div className="small" style={{ display: 'grid', gap: 8 }}>
          <div>Jasa Modal = ({rp(mine.user.totalSimpanan)} ÷ total simpanan semua anggota) × alokasi jasa modal</div>
          <div>Jasa Usaha = ({rp(mine.user.totalTransaksi)} ÷ total transaksi semua anggota) × alokasi jasa usaha</div>
        </div>
        <button className="btn btn-navy btn-sm mt16 no-print" onClick={() => window.print()}>🖨️ Cetak Bukti SHU</button>
      </div>
      <div className="period mt16" style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 16, padding: 18 }}>
        <h3 className="mb8">Alokasi SHU Koperasi ({st.tahun})</h3>
        {Object.entries({ 'Cadangan Koperasi': st.alokasi.cadangan, 'Jasa Modal': st.alokasi.jasaModal, 'Jasa Usaha': st.alokasi.jasaUsaha, 'Dana Pengurus & Karyawan': st.alokasi.pengurus, 'Dana Pendidikan': st.alokasi.pendidikan, 'Dana Sosial/SAR': st.alokasi.sosial }).map(([k, v]) => (
          <div className="shubar" key={k}><span>{k}</span><div className="progress"><div style={{ width: v + '%' }} /></div><b>{v}% • {rpShort((st.totalShu * v) / 100)}</b></div>
        ))}
      </div>
    </div>
  );
}

/* ================= VALIDASI ANGGOTA ================= */
function Validasi({ db, update, toast }) {
  const pending = db.users.filter((u) => u.status === 'Pending');
  const aktif = db.users.filter((u) => u.status === 'Aktif');
  const approve = (id) => {
    update((d) => {
      const u = d.users.find((x) => x.id === id);
      if (u) { u.status = 'Aktif'; u.totalSimpanan = (u.totalSimpanan || 0) + 500000; }
      d.savings.push({ id: 's' + uid(), userId: id, tanggal: today(), jenis: 'Simpanan Pokok', tipe: 'SETOR', nominal: 500000, saldo: 500000, keterangan: 'Simpanan pokok awal saat registrasi disahkan' });
    });
    toast('✅ Anggota disahkan! Simpanan Pokok Rp 500.000 tercatat otomatis.');
  };
  const reject = (id) => {
    update((d) => { const u = d.users.find((x) => x.id === id); if (u) u.status = 'Ditolak'; });
    toast('🗑️ Pendaftaran ditolak.');
  };
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>✅ Validasi Pendaftaran Anggota</h2>
      <p className="muted small">Pendaftar baru berstatus <b>Pending</b> hingga diverifikasi. Pengesahan otomatis mencatat Simpanan Pokok Rp 500.000.</p>
      {pending.length === 0 && <div className="mt16"><EmptyState ikon="🎉" judul="Tidak ada antrean" teks="Semua pendaftaran sudah diproses. Pendaftar baru akan muncul di sini." /></div>}
      <div style={{ display: 'grid', gap: 14 }} className="mt16">
        {pending.map((u) => (
          <div className="card" key={u.id}>
            <div className="row between" style={{ flexWrap: 'wrap' }}>
              <div className="row"><Avatar name={u.nama} /><div><b>{u.nama}</b><div className="tiny muted">NIK {u.nik} • {u.ttl}</div><div className="tiny muted">{u.wilayah} • {u.noHp} • {u.email}</div></div></div>
              <div className="row">
                <span className="badge b-amber">🪪 Foto KTP/KTA terlampir</span>
                <button className="btn btn-green btn-sm" onClick={() => approve(u.id)}>✓ Sahkan Anggota</button>
                <button className="btn btn-ghost btn-sm" onClick={() => reject(u.id)}>Tolak</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt32 mb16">Anggota & Pengurus Aktif ({aktif.length})</h3>
      <div className="tblwrap"><table><thead><tr><th>Nama</th><th>Peran</th><th>Wilayah</th><th>No. HP</th><th className="num">Total Simpanan</th><th>Status</th></tr></thead>
        <tbody>{aktif.map((u) => (
          <tr key={u.id}><td><div className="row"><Avatar name={u.nama} size="sm" /><b>{u.nama}</b></div></td><td style={{ textTransform: 'capitalize' }}>{u.role === 'anggota' ? 'Anggota' : u.role}</td><td>{u.wilayah}</td><td>{u.noHp}</td><td className="num">{rp(u.totalSimpanan || 0)}</td><td><Badge>Aktif</Badge></td></tr>
        ))}</tbody></table></div>
    </div>
  );
}

/* ================= KELOLA PESANAN & STOK ================= */
function KelolaToko({ db, update, toast }) {
  const setStatus = (oid, status) => { update((d) => { const o = d.orders.find((x) => x.id === oid); if (o) o.status = status; }); toast('📦 Status pesanan diperbarui: ' + status); };
  const adjStok = (pid, delta) => update((d) => { const p = d.products.find((x) => x.id === pid); if (p) p.stok = Math.max(0, p.stok + delta); });
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>📦 Kelola Pesanan & Stok</h2>
      <p className="muted small">Ubah status pesanan sesuai alur: Menunggu Pembayaran → Diproses → Dikirim → Selesai. Stok berkurang otomatis saat checkout.</p>
      <div style={{ display: 'grid', gap: 14 }} className="mt16">
        {db.orders.map((o) => (
          <div className="card" key={o.id}>
            <div className="row between" style={{ flexWrap: 'wrap' }}>
              <div><b style={{ color: 'var(--navy)' }}>{o.id}</b> <span className="muted small">• {tglID(o.tanggal)} • {o.userNama} • {o.metode}</span>
                <div className="small mt8">{o.items.map((i) => `${i.nama} ×${i.qty}`).join(', ')}</div>
                <div className="tiny muted">{o.bukti ? '🧾 Bukti bayar: ' + o.bukti : '⚠️ Bukti bayar belum diupload'}</div></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: 900, fontSize: 18 }}>{rp(o.total)}</div><div className="mt8"><Badge>{o.status}</Badge></div></div>
            </div>
            <div className="chiprow mt16 no-print">
              {STATUS_ORDER.map((s) => (
                <button key={s} className={'chip btn-sm' + (o.status === s ? ' on' : '')} style={{ padding: '7px 13px', fontSize: 12.5 }} onClick={() => setStatus(o.id, s)}>{s}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt32 mb16">Stok Produk</h3>
      <div className="tblwrap"><table><thead><tr><th>Produk</th><th>Kategori</th><th className="num">Harga Umum</th><th className="num">Harga Anggota</th><th className="num">Stok</th><th>Atur Stok</th></tr></thead>
        <tbody>{db.products.map((p) => (
          <tr key={p.id}><td><b>{p.ikon} {p.nama}</b></td><td>{p.kategori}</td><td className="num">{rp(p.hargaUmum)}</td><td className="num" style={{ color: 'var(--teal)', fontWeight: 800 }}>{rp(p.hargaAnggota)}</td>
            <td className="num"><span className={'badge ' + (p.stok <= 10 ? 'b-red' : 'b-green')}>{p.stok}</span></td>
            <td><div className="row"><button className="qtybtn" onClick={() => adjStok(p.id, -1)}>−</button><button className="qtybtn" onClick={() => adjStok(p.id, 1)}>+</button></div></td></tr>
        ))}</tbody></table></div>
    </div>
  );
}

/* ================= VERIFIKASI PINJAMAN ================= */
function VerifPinjaman({ db, user, update, toast }) {
  const [catatan, setCatatan] = useState('');
  const isAdmin = user.role === 'admin';
  const act = (id, status, note) => { update((d) => { const l = d.loans.find((x) => x.id === id); if (l) { l.status = status; if (note) l.catatan = note; if (status === 'Aktif') l.dibayar = 0; } }); toast(`✅ Pinjaman kini berstatus “${status}”.`); };
  const list = db.loans.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>🔍 Verifikasi & Persetujuan Pinjaman</h2>
      <p className="muted small">Pengurus memeriksa kelengkapan proposal. Admin memberi persetujuan akhir — jadwal angsuran terbentuk otomatis saat dicairkan (status Aktif).</p>
      <div className="field mt16" style={{ maxWidth: 520 }}>
        <label className="flabel">Catatan untuk pengajuan di bawah (opsional)</label>
        <input className="input" placeholder="cth. Proposal lengkap, survei usaha sudah dilakukan…" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
      </div>
      <div style={{ display: 'grid', gap: 14 }} className="mt8">
        {list.map((l) => {
          const s = simulasi(l.nominal, l.tenor, l.bunga);
          return (
            <div className="card" key={l.id}>
              <div className="row between" style={{ flexWrap: 'wrap' }}>
                <div><b style={{ color: 'var(--navy)' }}>{l.id}</b> <span className="muted small">• {l.userNama} • {tglID(l.tanggal)}</span>
                  <div style={{ fontSize: 19, fontWeight: 900 }}>{rp(l.nominal)} <span className="muted small">× {l.tenor} bln • {rp(s.perBulan)}/bln • total {rp(s.totalBayar)}</span></div>
                  <p className="small muted">“{l.tujuan}”{l.proposal && <> • 📎 {l.proposal}</>}</p>
                  {l.catatan && <p className="tiny mt8"><b>Catatan:</b> {l.catatan}</p>}</div>
                <Badge>{l.status}</Badge>
              </div>
              <div className="row mt16 no-print" style={{ flexWrap: 'wrap' }}>
                <button className="btn btn-teal btn-sm" onClick={() => act(l.id, 'Diverifikasi Pengurus', catatan || 'Kelengkapan proposal terverifikasi Pengurus.')}>✓ Verifikasi Pengurus</button>
                <button className="btn btn-ghost btn-sm" onClick={() => act(l.id, 'Perlu Revisi', catatan || 'Mohon lengkapi proposal & tujuan penggunaan dana.')}>↩ Perlu Revisi</button>
                <button className="btn btn-green btn-sm" disabled={!isAdmin} title={isAdmin ? '' : 'Hanya Admin'} onClick={() => act(l.id, 'Aktif', catatan || 'Disetujui Admin — pinjaman dicairkan & jadwal angsuran dibuat.')}>💰 Setujui & Cairkan (Admin)</button>
                <button className="btn btn-red btn-sm" disabled={!isAdmin} title={isAdmin ? '' : 'Hanya Admin'} onClick={() => act(l.id, 'Ditolak', catatan || 'Ditolak Admin pada tahap persetujuan akhir.')}>✕ Tolak (Admin)</button>
              </div>
              {!isAdmin && <p className="hint">Persetujuan akhir & pencairan hanya oleh Super Admin.</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================= PENGATURAN SHU (ADMIN) ================= */
function ShuSetting({ db, update, toast }) {
  const st = db.shuSettings;
  const [f, setF] = useState({ tahun: st.tahun, totalShu: st.totalShu, bungaPinjaman: st.bungaPinjaman, alokasi: { ...st.alokasi } });
  const totalPct = Object.values(f.alokasi).reduce((s, v) => s + (Number(v) || 0), 0);
  const rows = hitungSHU(db.users, { ...st, totalShu: Number(f.totalShu), alokasi: f.alokasi });
  const save = (e) => {
    e.preventDefault();
    if (totalPct !== 100) return toast(`⚠️ Total alokasi harus 100% (saat ini ${totalPct}%). Sesuaikan persentase.`);
    update((d) => { d.shuSettings = { tahun: Number(f.tahun), totalShu: Number(f.totalShu), bungaPinjaman: Number(f.bungaPinjaman), alokasi: Object.fromEntries(Object.entries(f.alokasi).map(([k, v]) => [k, Number(v)])) }; });
    toast('✅ Parameter SHU tersimpan. Kalkulasi per anggota diperbarui otomatis.');
  };
  const keys = [['cadangan', 'Cadangan Koperasi'], ['jasaModal', 'Jasa Modal (dari simpanan)'], ['jasaUsaha', 'Jasa Usaha (dari transaksi)'], ['pengurus', 'Dana Pengurus & Karyawan'], ['pendidikan', 'Dana Pendidikan'], ['sosial', 'Dana Sosial/SAR']];
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>⚙️ Pengaturan SHU & Parameter</h2>
      <p className="muted small">Khusus Super Admin. Total alokasi wajib <b>100%</b>. Rumus proporsional diterapkan otomatis ke setiap anggota.</p>
      <form className="card mt16" onSubmit={save}>
        <div className="fgrid">
          <div className="field"><label className="flabel">Tahun Buku</label><input type="number" className="input" value={f.tahun} onChange={(e) => setF({ ...f, tahun: e.target.value })} /></div>
          <div className="field"><label className="flabel">Total SHU Bersih (Rp)</label><input type="number" className="input" value={f.totalShu} onChange={(e) => setF({ ...f, totalShu: e.target.value })} /></div>
          <div className="field"><label className="flabel">Bunga/Jasa Pinjaman (% per bulan, flat)</label><input type="number" step="0.1" min="0" className="input" value={f.bungaPinjaman} onChange={(e) => setF({ ...f, bungaPinjaman: e.target.value })} /><div className="hint">Dipakai kalkulator simulasi & pengajuan baru.</div></div>
        </div>
        <h3 className="mt16 mb16">Alokasi Pembagian SHU</h3>
        {keys.map(([k, label]) => (
          <div className="shubar" key={k}>
            <span style={{ fontWeight: 700 }}>{label}</span>
            <input type="range" min="0" max="60" value={f.alokasi[k]} onChange={(e) => setF({ ...f, alokasi: { ...f.alokasi, [k]: Number(e.target.value) } })} />
            <input type="number" min="0" max="100" className="input" style={{ padding: '8px 10px' }} value={f.alokasi[k]} onChange={(e) => setF({ ...f, alokasi: { ...f.alokasi, [k]: e.target.value } })} />
          </div>
        ))}
        <div className="row between mt16" style={{ background: totalPct === 100 ? 'var(--green-l)' : 'var(--red-l)', padding: '12px 16px', borderRadius: 12 }}>
          <span style={{ fontWeight: 800 }}>Total alokasi</span><b style={{ color: totalPct === 100 ? '#0B7A47' : '#B3261E' }}>{totalPct}% {totalPct === 100 ? '✓ Valid' : '— harus 100%'}</b>
        </div>
        <button className="btn btn-primary mt16" type="submit">💾 Simpan & Hitung Ulang SHU</button>
      </form>

      <h3 className="mt32 mb16">Hasil Kalkulasi Otomatis per Anggota</h3>
      <div className="tblwrap"><table><thead><tr><th>Peringkat</th><th>Anggota</th><th className="num">Simpanan</th><th className="num">Transaksi</th><th className="num">Jasa Modal</th><th className="num">Jasa Usaha</th><th className="num">Total Diterima</th></tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={r.user.id}><td>#{i + 1}</td><td><div className="row"><Avatar name={r.user.nama} size="sm" /><b>{r.user.nama}</b></div></td><td className="num">{rp(r.user.totalSimpanan)}</td><td className="num">{rp(r.user.totalTransaksi)}</td><td className="num">{rp(r.jasaModal)}</td><td className="num">{rp(r.jasaUsaha)}</td><td className="num" style={{ fontWeight: 900, color: 'var(--teal)' }}>{rp(r.total)}</td></tr>
        ))}</tbody></table></div>
    </div>
  );
}

/* ================= KONTEN CMS ================= */
function Konten({ db, update, toast }) {
  const [berita, setBerita] = useState({ judul: '', kategori: 'Koperasi', ringkas: '', isi: '' });
  const [agenda, setAgenda] = useState({ judul: '', tanggal: today(), lokasi: '', jenis: 'Pelatihan', desc: '' });
  const [prog, setProg] = useState({ judul: '', kategori: 'Bencana Alam', target: '', desk: '', ikon: '❤️' });
  const addPost = (e) => { e.preventDefault(); update((d) => d.posts.unshift({ id: 'n' + uid(), img: '/images/hero-sar.jpg', tanggal: today(), ...berita })); toast('📰 Berita diterbitkan ke portal publik.'); setBerita({ judul: '', kategori: 'Koperasi', ringkas: '', isi: '' }); };
  const addEvent = (e) => { e.preventDefault(); update((d) => d.events.unshift({ id: 'e' + uid(), waktu: '09.00 WIT', ...agenda })); toast('📅 Agenda ditambahkan ke kalender publik.'); setAgenda({ judul: '', tanggal: today(), lokasi: '', jenis: 'Pelatihan', desc: '' }); };
  const addProg = (e) => { e.preventDefault(); update((d) => d.programs.unshift({ id: 'd' + uid(), terkumpul: 0, donatur: 0, target: Number(prog.target) || 10000000, batas: '2027-06-30', lokasi: 'Maluku', img: '/images/relief.jpg', ...prog })); toast('❤️ Program donasi aktif di halaman publik.'); setProg({ judul: '', kategori: 'Bencana Alam', target: '', desk: '', ikon: '❤️' }); };
  const del = (kind, id, label) => { update((d) => { d[kind] = d[kind].filter((x) => x.id !== id); }); toast('🗑️ ' + label + ' dihapus.'); };

  const Row = ({ judul, sub, onDel }) => (
    <div className="row between" style={{ padding: '10px 0', borderBottom: '1px solid #EEF3F6' }}>
      <div><b className="small">{judul}</b><div className="tiny muted">{sub}</div></div>
      <button className="btn btn-ghost btn-sm" onClick={onDel}>Hapus</button>
    </div>
  );

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>✍️ Kelola Konten Portal Publik</h2>
      <p className="muted small">Berita, agenda, dan program donasi yang Anda terbitkan langsung tampil di halaman publik.</p>
      <div className="grid2 mt16">
        <form className="card" onSubmit={addPost}>
          <h3 className="mb16">📰 Berita / Artikel Baru</h3>
          <div className="field"><label className="flabel">Judul *</label><input required className="input" value={berita.judul} onChange={(e) => setBerita({ ...berita, judul: e.target.value })} /></div>
          <div className="field"><label className="flabel">Kategori</label><select className="input" value={berita.kategori} onChange={(e) => setBerita({ ...berita, kategori: e.target.value })}>{['Aksi Tanggap Darurat', 'Pelatihan', 'Koperasi', 'Edukasi', 'Rilis Resmi'].map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label className="flabel">Ringkas</label><textarea rows={2} className="input" value={berita.ringkas} onChange={(e) => setBerita({ ...berita, ringkas: e.target.value })} /></div>
          <div className="field"><label className="flabel">Isi Artikel</label><textarea rows={3} className="input" value={berita.isi} onChange={(e) => setBerita({ ...berita, isi: e.target.value })} /></div>
          <button className="btn btn-teal btn-sm">Terbitkan Berita</button>
          <div className="mt16">{db.posts.slice(0, 4).map((p) => <Row key={p.id} judul={p.judul} sub={p.kategori + ' • ' + tglID(p.tanggal)} onDel={() => del('posts', p.id, 'Berita')} />)}</div>
        </form>
        <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
          <form className="card" onSubmit={addEvent}>
            <h3 className="mb16">📅 Agenda Kegiatan Baru</h3>
            <div className="field"><label className="flabel">Judul *</label><input required className="input" value={agenda.judul} onChange={(e) => setAgenda({ ...agenda, judul: e.target.value })} /></div>
            <div className="fgrid">
              <div className="field"><label className="flabel">Tanggal</label><input type="date" className="input" value={agenda.tanggal} onChange={(e) => setAgenda({ ...agenda, tanggal: e.target.value })} /></div>
              <div className="field"><label className="flabel">Jenis</label><select className="input" value={agenda.jenis} onChange={(e) => setAgenda({ ...agenda, jenis: e.target.value })}>{['Pelatihan', 'Rapat', 'Bakti Sosial', 'Operasi'].map((c) => <option key={c}>{c}</option>)}</select></div>
            </div>
            <div className="field"><label className="flabel">Lokasi</label><input className="input" value={agenda.lokasi} onChange={(e) => setAgenda({ ...agenda, lokasi: e.target.value })} /></div>
            <button className="btn btn-navy btn-sm">Tambah Agenda</button>
            <div className="mt16">{db.events.slice(0, 3).map((p) => <Row key={p.id} judul={p.judul} sub={tglID(p.tanggal) + ' • ' + p.lokasi} onDel={() => del('events', p.id, 'Agenda')} />)}</div>
          </form>
          <form className="card" onSubmit={addProg}>
            <h3 className="mb16">❤️ Program Donasi Baru</h3>
            <div className="field"><label className="flabel">Judul Program *</label><input required className="input" value={prog.judul} onChange={(e) => setProg({ ...prog, judul: e.target.value })} /></div>
            <div className="fgrid">
              <div className="field"><label className="flabel">Target Dana (Rp)</label><input type="number" className="input" value={prog.target} onChange={(e) => setProg({ ...prog, target: e.target.value })} /></div>
              <div className="field"><label className="flabel">Kategori</label><select className="input" value={prog.kategori} onChange={(e) => setProg({ ...prog, kategori: e.target.value })}>{['Bencana Alam', 'Sarana SAR', 'Pendidikan', 'Kesehatan'].map((c) => <option key={c}>{c}</option>)}</select></div>
            </div>
            <div className="field"><label className="flabel">Deskripsi</label><textarea rows={2} className="input" value={prog.desk} onChange={(e) => setProg({ ...prog, desk: e.target.value })} /></div>
            <button className="btn btn-primary btn-sm">Aktifkan Program</button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ================= LAPORAN KEUANGAN ================= */
function Laporan({ db, toast }) {
  const totalSimpanan = db.users.filter((u) => u.status === 'Aktif').reduce((s, u) => s + (u.totalSimpanan || 0), 0);
  const piutang = db.loans.filter((l) => l.status === 'Aktif').reduce((s, l) => s + l.nominal, 0);
  const omzet = db.orders.reduce((s, o) => s + o.total, 0);
  const donasi = db.programs.reduce((s, p) => s + p.terkumpul, 0);
  const shuRows = hitungSHU(db.users, db.shuSettings);
  const exportAll = () => {
    downloadCSV('laporan-keuangan-sarhid.csv', [
      ['LAPORAN KEUANGAN KSU SAR HIDAYATULLAH — ' + new Date().toLocaleDateString('id-ID')],
      ['Uraian', 'Nominal (Rp)'],
      ['Total Simpanan Anggota Aktif', totalSimpanan],
      ['Piutang Pinjaman Aktif', piutang],
      ['Omzet Toko SAR', omzet],
      ['Total Donasi Terkumpul', donasi],
      ['Total SHU Tahun Buku ' + db.shuSettings.tahun, db.shuSettings.totalShu],
      [],
      ['Rincian SHU per Anggota'],
      ['Nama', 'Jasa Modal', 'Jasa Usaha', 'Total SHU'],
      ...shuRows.map((r) => [r.user.nama, r.jasaModal, r.jasaUsaha, r.total]),
    ]);
    toast('⬇ Laporan CSV terunduh.');
  };
  return (
    <div>
      <div className="row between" style={{ flexWrap: 'wrap' }}>
        <div><h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>📑 Laporan Keuangan</h2><p className="muted small">Ringkasan keuangan koperasi untuk Admin/Pengurus — dapat diekspor & dicetak.</p></div>
        <div className="row no-print">
          <button className="btn btn-teal btn-sm" onClick={exportAll}>⬇ Ekspor CSV</button>
          <button className="btn btn-navy btn-sm" onClick={() => window.print()}>🖨️ Cetak</button>
        </div>
      </div>
      <div className="grid4 mt16">
        <StatCard ikon="🏦" bg="#E6F4F3" judul="Total Simpanan" nilai={rpShort(totalSimpanan)} sub={rp(totalSimpanan)} />
        <StatCard ikon="💸" bg="#FFEDE4" judul="Piutang Pinjaman" nilai={rpShort(piutang)} sub={db.loans.filter((l) => l.status === 'Aktif').length + ' pinjaman aktif'} />
        <StatCard ikon="🛍️" bg="#E8F0FE" judul="Omzet Toko" nilai={rpShort(omzet)} sub={db.orders.length + ' pesanan tercatat'} />
        <StatCard ikon="❤️" bg="#FDECEC" judul="Donasi Terkumpul" nilai={rpShort(donasi)} sub={rp(donasi)} />
      </div>
      <div className="tblwrap mt16"><table><thead><tr><th>Anggota (SHU {db.shuSettings.tahun})</th><th className="num">Jasa Modal</th><th className="num">Jasa Usaha</th><th className="num">Total SHU</th></tr></thead>
        <tbody>{shuRows.map((r) => (
          <tr key={r.user.id}><td><b>{r.user.nama}</b> <span className="muted tiny">({r.user.wilayah})</span></td><td className="num">{rp(r.jasaModal)}</td><td className="num">{rp(r.jasaUsaha)}</td><td className="num" style={{ fontWeight: 900 }}>{rp(r.total)}</td></tr>
        ))}</tbody></table></div>
    </div>
  );
}

/* ================= SHELL DASHBOARD ================= */
export default function Dashboard({ db, user, update, toast, setView, goShop, openDonasi }) {
  const isStaff = user.role !== 'anggota';
  const isAdmin = user.role === 'admin';
  const pendingUsers = db.users.filter((u) => u.status === 'Pending').length;
  const pendingLoans = db.loans.filter((l) => ['Pending', 'Diverifikasi Pengurus'].includes(l.status)).length;
  const pendingOrders = db.orders.filter((o) => o.status === 'Menunggu Pembayaran').length;

  const tabs = [
    { id: 'ringkasan', label: 'Ringkasan', ikon: '📊' },
    { id: 'tabungan', label: 'Buku Tabungan', ikon: '📖' },
    { id: 'pinjaman', label: 'Pinjaman & Simulasi', ikon: '💸' },
    { id: 'shu', label: isStaff ? 'SHU Anggota' : 'SHU Saya', ikon: '🎁' },
    { id: 'pesanan', label: 'Pesanan', ikon: '🛍️', badge: isStaff ? pendingOrders : 0 },
    ...(isStaff ? [
      { id: 'validasi', label: 'Validasi Anggota', ikon: '✅', badge: pendingUsers },
      { id: 'kelola', label: 'Kelola Pesanan & Stok', ikon: '📦' },
      { id: 'verifpinjam', label: 'Verifikasi Pinjaman', ikon: '🔍', badge: pendingLoans },
      { id: 'konten', label: 'Kelola Konten', ikon: '✍️' },
    ] : []),
    ...(isAdmin ? [
      { id: 'shusetting', label: 'Pengaturan SHU', ikon: '⚙️' },
      { id: 'laporan', label: 'Laporan Keuangan', ikon: '📑' },
    ] : []),
  ];
  const [tab, setTab] = useState('ringkasan');
  const active = tabs.find((t) => t.id === tab) || tabs[0];

  const render = () => {
    switch (active.id) {
      case 'ringkasan': return <Ringkasan db={db} user={user} goTab={setTab} openDonasi={openDonasi} />;
      case 'tabungan': return <Tabungan db={db} user={user} update={update} toast={toast} />;
      case 'pinjaman': return <Pinjaman db={db} user={user} update={update} toast={toast} />;
      case 'shu': return isStaff ? <ShuAnggotaAll db={db} /> : <ShuAnggota db={db} user={user} />;
      case 'pesanan': return <PesananSaya db={db} user={user} goShop={goShop} />;
      case 'validasi': return <Validasi db={db} update={update} toast={toast} />;
      case 'kelola': return <KelolaToko db={db} update={update} toast={toast} />;
      case 'verifpinjam': return <VerifPinjaman db={db} user={user} update={update} toast={toast} />;
      case 'konten': return <Konten db={db} update={update} toast={toast} />;
      case 'shusetting': return <ShuSetting db={db} update={update} toast={toast} />;
      case 'laporan': return <Laporan db={db} toast={toast} />;
      default: return <Ringkasan db={db} user={user} goTab={setTab} openDonasi={openDonasi} />;
    }
  };

  return (
    <div className="wrap">
      <div className="dash">
        <aside className="side no-print">
          <div className="side-user">
            <Avatar name={user.nama} />
            <div><div style={{ fontWeight: 900, fontSize: 15, lineHeight: 1.2 }}>{user.nama}</div><div className="tiny" style={{ color: '#9FB8CC', textTransform: 'capitalize' }}>{user.role === 'anggota' ? 'Anggota Relawan' : user.role} • {user.wilayah}</div></div>
          </div>
          {tabs.map((t) => (
            <button key={t.id} className={active.id === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              <span>{t.ikon}</span> {t.label}
              {t.badge > 0 && <span className="cnt">{t.badge}</span>}
            </button>
          ))}
          <div style={{ borderTop: '1px solid rgba(255,255,255,.14)', marginTop: 10, paddingTop: 10 }}>
            <button onClick={() => setView('home')}><span>🌐</span> Portal Publik</button>
            <button onClick={() => setView('shop')}><span>🛒</span> Toko SAR</button>
          </div>
          <div style={{ background: 'rgba(255,255,255,.08)', borderRadius: 14, padding: 14, marginTop: 14 }}>
            <div className="tiny" style={{ color: '#FFC9A8', fontWeight: 900 }}>SIAGA 24 JAM</div>
            <div className="small mt8">Posko SAR Hidayatullah<br /><b>0812-3456-7890</b></div>
          </div>
        </aside>

        <div>
          <div className="dtabs no-print">
            {tabs.map((t) => (
              <button key={t.id} className={active.id === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.ikon} {t.label}{t.badge > 0 ? ` (${t.badge})` : ''}</button>
            ))}
          </div>
          {render()}
        </div>
      </div>
    </div>
  );
}

function ShuAnggotaAll({ db }) {
  const rows = hitungSHU(db.users, db.shuSettings);
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>🎁 Distribusi SHU {db.shuSettings.tahun}</h2>
      <p className="muted small">Total SHU {rp(db.shuSettings.totalShu)}. Pengaturan parameter ada di tab Pengaturan SHU (Admin).</p>
      <div className="tblwrap mt16"><table><thead><tr><th>Anggota</th><th>Wilayah</th><th className="num">Jasa Modal</th><th className="num">Jasa Usaha</th><th className="num">Total</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.user.id}><td><div className="row"><Avatar name={r.user.nama} size="sm" /><b>{r.user.nama}</b></div></td><td>{r.user.wilayah}</td><td className="num">{rp(r.jasaModal)}</td><td className="num">{rp(r.jasaUsaha)}</td><td className="num" style={{ fontWeight: 900, color: 'var(--teal)' }}>{rp(r.total)}</td></tr>
        ))}</tbody></table></div>
      <p className="hint mt8">Anggota melihat rincian pribadinya di dashboard masing-masing. Total dibagikan proporsional sesuai rumus Jasa Modal & Jasa Usaha.</p>
    </div>
  );
}
