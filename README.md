# Koperasi Serba Usaha (KSU) & Portal Publik SAR Hidayatullah

Web app responsif (mobile-first) sesuai PRD v1.0 tanggal 25 Desember 2026 — mengintegrasikan portal publik SAR dengan sistem manajemen koperasi bagi relawan.

## Cara Menjalankan

```bash
npm install
npm run dev     # pengembangan (port 5173)
npm run build   # build produksi
```

## Akun Demo (Login)

| Peran | Email | Password |
|---|---|---|
| Super Admin | `admin@sarhid.id` | `admin123` |
| Pengurus Koperasi | `pengurus@sarhid.id` | `pengurus123` |
| Anggota Relawan | `anggota@sarhid.id` | `anggota123` |

Tersedia juga tombol **Login Cepat** di halaman Masuk. Data tersimpan di `localStorage` browser (tombol *Reset Demo* untuk mengembalikan ke data awal).

## Fitur per PRD

### Portal Publik (Guest)
- **Beranda** — hero misi SAR, CTA *Donasi Sekarang* & *Daftar Anggota Relawan*, statistik, layanan, program unggulan, toko unggulan, realisasi, berita, agenda.
- **Donasi Program** — progress bar terkumpul vs target, nominal cepat + nominal lain, metode transfer/QRIS/tunai, upload bukti; donasi langsung memperbarui progress & daftar donasi terakhir.
- **Laporan Realisasi** — total tersalurkan, filter per kategori, foto kegiatan, nominal & penerima manfaat.
- **Berita & Artikel** — filter kategori, modal baca artikel.
- **Agenda Kegiatan** — kartu tanggal, lokasi, waktu, tombol pengingat.

### Autentikasi & Pendaftaran
- Login email/password dengan redirect sesuai peran (Admin/Pengurus/Anggota), validasi status `Pending`/`Ditolak`.
- Registrasi mandiri: nama, NIK, TTL, WA, email, wilayah SAR, password, upload foto KTP/KTA — status awal `Pending`.

### Toko Online SAR
- Katalog dengan kategori (Seragam, Pakaian & Taktikal, Peralatan SAR, Camping & Logistik), pencarian, urutan harga/terlaris.
- **Diferensiasi harga**: harga umum untuk tamu, harga khusus anggota otomatis saat login.
- Keranjang & checkout: ambil di sekretariat / kirim (+ongkir), upload bukti bayar, stok berkurang otomatis, pesanan masuk antrean Pengurus.

### Simpanan & Buku Tabungan Digital
- Pencatatan terpisah Simpanan Pokok / Wajib / Sukarela.
- Buku tabungan gaya koperasi: mutasi kronologis (tanggal, keterangan, debit/tarik, kredit/setor, saldo akhir), cetak/PDF, unduh CSV.
- Pengurus/Admin menginput setoran & penarikan — saldo berjalan & total simpanan anggota diperbarui otomatis.

### Pinjaman, Proposal & Simulasi
- Kalkulator real-time: nominal (slider/input) × tenor 3/6/12/24 bulan × jasa flat (diatur Admin) → angsuran pokok + jasa, total jasa, total pengembalian.
- Form pengajuan + upload proposal (PDF/DOCX/JPG).
- Workflow: `Pending → Diverifikasi Pengurus / Perlu Revisi → Disetujui Admin (Aktif, jadwal angsuran terbentuk) / Ditolak`, lengkap dengan timeline status & catatan.

### SHU Otomatis
- Admin mengatur total SHU & 6 alokasi persentase (cadangan 20%, jasa modal 25%, jasa usaha 25%, pengurus 10%, pendidikan 10%, sosial/SAR 10%) — validasi total wajib 100%.
- Kalkulasi proporsional per rumus PRD (jasa modal dari total simpanan, jasa usaha dari total transaksi) untuk setiap anggota; anggota melihat rincian pribadinya.

### Dashboard Berbasis Peran (RBAC)
- **Anggota**: ringkasan, buku tabungan, pinjaman + simulasi, SHU saya, pesanan saya.
- **Pengurus**: + validasi anggota baru, kelola pesanan & stok, input simpanan, verifikasi awal pinjaman, kelola konten (berita/agenda/program).
- **Admin**: + persetujuan akhir & pencairan pinjaman, pengaturan SHU/bunga, laporan keuangan (ekspor CSV & cetak).

## Desain

Mobile-first & responsif penuh (bottom navigation di HP, sidebar di desktop), palet navy–teal dengan aksen rescue orange/amber, tipografi Plus Jakarta Sans + Fraunces, ikon emoji untuk kejelasan di lapangan.

## Struktur

```
src/
  App.jsx            # shell, navigasi, state global (localStorage), keranjang, donasi
  views/Public.jsx   # beranda, toko, donasi, realisasi, berita, agenda, auth, checkout, footer
  views/Dashboard.jsx# tab per peran: tabungan, pinjaman, SHU, validasi, kelola, laporan
  data/seed.js       # data awal (pengguna, produk, simpanan, pinjaman, program, SHU)
  utils.js           # format Rupiah, simulasi pinjaman, hitung SHU, ekspor CSV
  components/ui.jsx  # logo, badge, kartu statistik, modal, progress bar
```
