export const seedDB = {
  // ---------- USERS ----------
  users: [
    { id: 'u-admin', nama: 'H. Ahmad Fauzi', email: 'admin@sarhid.id', password: 'admin123', role: 'admin', wilayah: 'Maluku', noHp: '0812-3456-7801', nik: '8171011207800001', ttl: 'Ambon, 12-03-1980', status: 'Aktif', totalSimpanan: 12500000, totalTransaksi: 18400000 },
    { id: 'u-pengurus', nama: 'Siti Rahmawati', email: 'pengurus@sarhid.id', password: 'pengurus123', role: 'pengurus', wilayah: 'Maluku Tengah', noHp: '0813-9876-5402', nik: '8171024505850002', ttl: 'Masohi, 25-05-1985', status: 'Aktif', totalSimpanan: 9800000, totalTransaksi: 15200000 },
    { id: 'u-budi', nama: 'Budi Santoso', email: 'anggota@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Ambon', noHp: '0821-3344-5566', nik: '8171031703900003', ttl: 'Ambon, 17-03-1990', status: 'Aktif', totalSimpanan: 6850000, totalTransaksi: 9740000 },
    { id: 'u-sari', nama: 'Sari Wulandari', email: 'sari@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Banda Neira', noHp: '0812-7788-9900', nik: '8171040206920004', ttl: 'Banda, 02-06-1992', status: 'Aktif', totalSimpanan: 5400000, totalTransaksi: 7210000 },
    { id: 'u-andi', nama: 'Andi Prasetyo', email: 'andi@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Seram Barat', noHp: '0852-1122-3344', nik: '8171050911880005', ttl: 'Piru, 09-11-1988', status: 'Aktif', totalSimpanan: 8200000, totalTransaksi: 11230000 },
    { id: 'u-dewi', nama: 'Dewi Anggraini', email: 'dewi@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Ambon', noHp: '0813-5566-7788', nik: '8171063007950006', ttl: 'Ambon, 30-07-1995', status: 'Aktif', totalSimpanan: 3150000, totalTransaksi: 4860000 },
    { id: 'u-fajar', nama: 'Fajar Ramadhan', email: 'fajar@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Buru', noHp: '0822-9900-1122', nik: '8171071401930007', ttl: 'Namlea, 14-01-1993', status: 'Aktif', totalSimpanan: 4750000, totalTransaksi: 6390000 },
    { id: 'u-rina', nama: 'Rina Marlina', email: 'rina@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Tual', noHp: '0812-4455-6677', nik: '8171082208870008', ttl: 'Tual, 22-08-1987', status: 'Aktif', totalSimpanan: 5900000, totalTransaksi: 8050000 },
    { id: 'u-pending', nama: 'Yusuf Hamzah', email: 'yusuf@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Saparua', noHp: '0813-2211-4433', nik: '8171090509990009', ttl: 'Saparua, 05-09-1999', status: 'Pending', totalSimpanan: 0, totalTransaksi: 0 },
    { id: 'u-pending2', nama: 'Fitri Handayani', email: 'fitri@sarhid.id', password: 'anggota123', role: 'anggota', wilayah: 'Ambon', noHp: '0821-6677-8899', nik: '8171101110010010', ttl: 'Ambon, 11-10-2001', status: 'Pending', totalSimpanan: 0, totalTransaksi: 0 },
  ],

  // ---------- PRODUCTS ----------
  products: [
    { id: 'p1', nama: 'Seragam PDH SAR Hidayatullah', kategori: 'Seragam', hargaUmum: 285000, hargaAnggota: 225000, stok: 42, ikon: '🦺', bg: 'linear-gradient(135deg,#FFE8D6,#FFD9B8)', badge: 'Terlaris', rating: 4.9, terjual: 318 },
    { id: 'p2', nama: 'Setelan PDL Taktikal Hitam', kategori: 'Seragam', hargaUmum: 420000, hargaAnggota: 345000, stok: 18, ikon: '👕', bg: 'linear-gradient(135deg,#DCE8F5,#BFD4EC)', badge: 'Baru', rating: 4.8, terjual: 96 },
    { id: 'p3', nama: 'Jaket Rescue Windbreaker', kategori: 'Pakaian & Taktikal', hargaUmum: 350000, hargaAnggota: 285000, stok: 25, ikon: '🧥', bg: 'linear-gradient(135deg,#FFE3E3,#FFC9C9)', badge: '', rating: 4.9, terjual: 204 },
    { id: 'p4', nama: 'Helm SAR + Kacamata Pelindung', kategori: 'Peralatan SAR', hargaUmum: 275000, hargaAnggota: 218000, stok: 31, ikon: '⛑️', bg: 'linear-gradient(135deg,#FFF3C4,#FFE082)', badge: 'Terlaris', rating: 4.92, terjual: 412 },
    { id: 'p5', nama: 'Tali Rescue 11mm + Carabiner Set', kategori: 'Peralatan SAR', hargaUmum: 390000, hargaAnggota: 315000, stok: 14, ikon: '🧗', bg: 'linear-gradient(135deg,#D7F5E7,#A9EBCB)', badge: '', rating: 4.85, terjual: 157 },
    { id: 'p6', nama: 'Tenda Dome Kapasitas 4 Orang', kategori: 'Camping & Logistik', hargaUmum: 850000, hargaAnggota: 720000, stok: 9, ikon: '⛺', bg: 'linear-gradient(135deg,#DFF3E4,#BEE6C8)', badge: 'Promo', rating: 4.7, terjual: 64 },
    { id: 'p7', nama: 'Sepatu Bot Gunung Taktikal', kategori: 'Pakaian & Taktikal', hargaUmum: 520000, hargaAnggota: 430000, stok: 22, ikon: '🥾', bg: 'linear-gradient(135deg,#EADFF5,#D5BFF0)', badge: '', rating: 4.8, terjual: 143 },
    { id: 'p8', nama: 'Paket P3K Lapangan Lengkap', kategori: 'Peralatan SAR', hargaUmum: 185000, hargaAnggota: 145000, stok: 57, ikon: '🩹', bg: 'linear-gradient(135deg,#FFE0E6,#FFB9C9)', badge: 'Terlaris', rating: 4.95, terjual: 528 },
    { id: 'p9', nama: 'Ransel Logistik 45L Waterproof', kategori: 'Camping & Logistik', hargaUmum: 460000, hargaAnggota: 385000, stok: 27, ikon: '🎒', bg: 'linear-gradient(135deg,#D8F0F0,#A8DDDD)', badge: '', rating: 4.75, terjual: 88 },
    { id: 'p10', nama: 'Senter Kepala LED 800 Lumen', kategori: 'Camping & Logistik', hargaUmum: 145000, hargaAnggota: 112000, stok: 63, ikon: '🔦', bg: 'linear-gradient(135deg,#FFF7D6,#FFEC9E)', badge: 'Promo', rating: 4.6, terjual: 231 },
    { id: 'p11', nama: 'Rompi Lifebelt Pelampung SAR', kategori: 'Peralatan SAR', hargaUmum: 310000, hargaAnggota: 255000, stok: 16, ikon: '🛟', bg: 'linear-gradient(135deg,#FFE8D6,#FFCFB0)', badge: '', rating: 4.88, terjual: 119 },
    { id: 'p12', nama: 'Kemeja Lapangan Lengan Panjang', kategori: 'Seragam', hargaUmum: 195000, hargaAnggota: 158000, stok: 38, ikon: '👔', bg: 'linear-gradient(135deg,#E2E8F8,#C3D0F2)', badge: '', rating: 4.65, terjual: 77 },
  ],

  orders: [
    { id: 'ORD-2501', userId: 'u-budi', userNama: 'Budi Santoso', items: [{ nama: 'Helm SAR + Kacamata Pelindung', harga: 218000, qty: 1 }, { nama: 'Paket P3K Lapangan Lengkap', harga: 145000, qty: 2 }], total: 508000, status: 'Diproses', metode: 'Ambil di Sekretariat', bukti: 'bukti-transfer-budi.jpg', tanggal: '2026-12-18' },
    { id: 'ORD-2502', userId: 'u-sari', userNama: 'Sari Wulandari', items: [{ nama: 'Seragam PDH SAR Hidayatullah', harga: 225000, qty: 1 }], total: 225000, status: 'Selesai', metode: 'Dikirim', bukti: 'bukti-sari.png', tanggal: '2026-12-10' },
    { id: 'ORD-2503', userId: 'u-andi', userNama: 'Andi Prasetyo', items: [{ nama: 'Tali Rescue 11mm + Carabiner Set', harga: 315000, qty: 1 }, { nama: 'Senter Kepala LED 800 Lumen', harga: 112000, qty: 2 }], total: 539000, status: 'Menunggu Pembayaran', metode: 'Dikirim', bukti: '', tanggal: '2026-12-22' },
  ],

  // ---------- SAVINGS (Budi: buku tabungan detail) ----------
  savings: [
    { id: 's1', userId: 'u-budi', tanggal: '2026-01-05', jenis: 'Simpanan Pokok', tipe: 'SETOR', nominal: 500000, saldo: 500000, keterangan: 'Setoran awal simpanan pokok' },
    { id: 's2', userId: 'u-budi', tanggal: '2026-01-12', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 150000, keterangan: 'Iuran wajib Januari 2026' },
    { id: 's3', userId: 'u-budi', tanggal: '2026-02-10', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 300000, keterangan: 'Iuran wajib Februari 2026' },
    { id: 's4', userId: 'u-budi', tanggal: '2026-03-08', jenis: 'Simpanan Sukarela', tipe: 'SETOR', nominal: 750000, saldo: 750000, keterangan: 'Setoran sukarela via transfer BSI' },
    { id: 's5', userId: 'u-budi', tanggal: '2026-03-15', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 450000, keterangan: 'Iuran wajib Maret 2026' },
    { id: 's6', userId: 'u-budi', tanggal: '2026-04-20', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 600000, keterangan: 'Iuran wajib April 2026' },
    { id: 's7', userId: 'u-budi', tanggal: '2026-05-11', jenis: 'Simpanan Sukarela', tipe: 'SETOR', nominal: 500000, saldo: 1250000, keterangan: 'Setoran sukarela tunai sekretariat' },
    { id: 's8', userId: 'u-budi', tanggal: '2026-06-09', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 750000, keterangan: 'Iuran wajib Juni 2026' },
    { id: 's9', userId: 'u-budi', tanggal: '2026-08-14', jenis: 'Simpanan Sukarela', tipe: 'TARIK', nominal: 300000, saldo: 950000, keterangan: 'Penarikan sukarela untuk keperluan keluarga' },
    { id: 's10', userId: 'u-budi', tanggal: '2026-09-07', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 900000, keterangan: 'Iuran wajib September 2026' },
    { id: 's11', userId: 'u-budi', tanggal: '2026-11-03', jenis: 'Simpanan Sukarela', tipe: 'SETOR', nominal: 1000000, saldo: 1950000, keterangan: 'Setoran sukarela via transfer' },
    { id: 's12', userId: 'u-budi', tanggal: '2026-12-06', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 1050000, keterangan: 'Iuran wajib Desember 2026' },
    { id: 's13', userId: 'u-sari', tanggal: '2026- builds', jenis: 'Simpanan Wajib', tipe: 'SETOR', nominal: 150000, saldo: 150000, keterangan: 'Iuran wajib' },
    { id: 's14', userId: 'u-sari', tanggal: '2026-06-10', jenis: 'Simpanan Pokok', tipe: 'SETOR', nominal: 500000, saldo: 500000, keterangan: 'Simpanan pokok anggota' },
    { id: 's15', userId: 'u-sari', tanggal: '2026-09-12', jenis: 'Simpanan Sukarela', tipe: 'SETOR', nominal: 600000, saldo: 600000, keterangan: 'Setoran sukarela' },
    { id: 's16', userId: 'u-andi', tanggal: '2026-04-02', jenis: 'Simpanan Pokok', tipe: 'SETOR', nominal: 500000, saldo: 500000, keterangan: 'Simpanan pokok anggota' },
    { id: 's17', userId: 'u-andi', tanggal: '2026-07-19', jenis: 'Simpanan Sukarela', tipe: 'SETOR', nominal: 1500000, saldo: 1500000, keterangan: 'Setoran sukarela' },
  ].map((x) => ({ ...x, tanggal: x.tanggal.includes(' ') ? '2026-03-04' : x.tanggal })),

  // ---------- LOANS ----------
  loans: [
    { id: 'LN-101', userId: 'u-budi', userNama: 'Budi Santoso', nominal: 5000000, tenor: 12, bunga: 1.2, tujuan: 'Modal usaha warung kopi relawan', proposal: 'proposal-usaha-budi.pdf', status: 'Aktif', catatan: 'Disetujui Admin — dicairkan 03-06-2026', tanggal: '2026-05-28', dibayar: 6 },
    { id: 'LN-102', userId: 'u-dewi', userNama: 'Dewi Anggraini', nominal: 3000000, tenor: 6, bunga: 1.2, tujuan: 'Pembelian motor bekas untuk operasional SAR wilayah Ambon', proposal: 'proposal-motor-dewi.pdf', status: 'Diverifikasi Pengurus', catatan: 'Proposal lengkap, siap diputuskan Admin', tanggal: '2026-12-15', dibayar: 0 },
    { id: 'LN-103', userId: 'u-fajar', userNama: 'Fajar Ramadhan', nominal: 7500000, tenor: 24, bunga: 1.2, tujuan: 'Renovasi rumah pasca banjir', proposal: '', status: 'Pending', catatan: '', tanggal: '2026-12-20', dibayar: 0 },
    { id: 'LN-104', userId: 'u-rina', userNama: 'Rina Marlina', nominal: 2000000, tenor: 3, bunga: 1.2, tujuan: 'Biaya pendidikan anak', proposal: 'proposal-pendidikan-rina.docx', status: 'Disetujui', catatan: 'Disetujui Admin, jadwal angsuran dibuat', tanggal: '2026-12-05', dibayar: 0 },
  ],

  // ---------- DONATION PROGRAMS ----------
  programs: [
    { id: 'd1', judul: 'Tanggap Darurat Banjir Maluku Tengah', kategori: 'Bencana Alam', target: 150000000, terkumpul: 98400000, donatur: 1247, desk: 'Evakuasi warga terdampak banjir di Masohi & sekitarnya — dapur umum, logistik, dan pemulihan rumah warga.', ikon: '🌊', lokasi: 'Maluku Tengah', batas: '2027-01-15', img: '/images/relief.jpg' },
    { id: 'd2', judul: 'Perahu Karet & Peralatan Evakuasi SAR', kategori: 'Sarana SAR', target: 75000000, terkumpul: 41200000, donatur: 638, desk: 'Pengadaan perahu karet, mesin tempel, dan alat evakuasi air untuk posko SAR wilayah kepulauan.', ikon: '🛟', lokasi: 'Ambon & Kepulauan Lease', batas: '2027-02-28', img: '/images/hero-sar.jpg' },
    { id: 'd3', judul: 'Sekolah Tangguh Bencana Anak Pesisir', kategori: 'Pendidikan', target: 50000000, terkumpul: 31750000, donatur: 892, desk: 'Pelatihan mitigasi bencana, jalur evakuasi, dan tas siaga bencana untuk 1.200 anak sekolah pesisir.', ikon: '🎒', lokasi: 'Maluku', batas: '2027-03-31', img: '/images/relief.jpg' },
    { id: 'd4', judul: 'Dapur Umum Korban Gempa & Longsor', kategori: 'Bencana Alam', target: 100000000, terkumpul: 67100000, donatur: 1013, desk: 'Layanan dapur umum dan distribusi makanan siap saji bagi pengungsi di titik-titik evakuasi.', ikon: '🍲', lokasi: 'Seram & Buru', batas: '2027-01-31', img: '/images/hero-sar.jpg' },
  ],

  realisasi: [
    { id: 'r1', judul: 'Penyaluran Bantuan Banjir Masohi — Tahap 2', kategori: 'Bencana Alam', bulan: 'Desember 2026', nominal: 38500000, penerima: '412 KK', img: '/images/relief.jpg', desc: 'Distribusi sembako, selimut, dan dapur umum selama 6 hari di 4 desa terdampak.' },
    { id: 'r2', judul: 'Evakuasi & Pendampingan Longsor Saparua', kategori: 'Bencana Alam', bulan: 'November 2026', nominal: 21750000, penerima: '186 KK', img: '/images/hero-sar.jpg', desc: 'Pembersihan material longsor, pendirian tenda pengungsi, dan layanan kesehatan keliling.' },
    { id: 'r3', judul: 'Pelatihan Water Rescue Relawan Baru', kategori: 'Pendidikan', bulan: 'November 2026', nominal: 12900000, penerima: '87 relawan', img: '/images/hero-sar.jpg', desc: 'Diklat water rescue batch 12: teknik evakuasi air, penggunaan perahu karet, dan P3K air.' },
    { id: 'r4', judul: 'Bakti Sosial Pesisir & Layanan Kesehatan Gratis', kategori: 'Kesehatan', bulan: 'Oktober 2026', nominal: 9450000, penerima: '630 warga', img: '/images/relief.jpg', desc: 'Pemeriksaan kesehatan gratis, pembagian vitamin, dan edukasi kesiapsiagaan tsunami.' },
  ],

  posts: [
    { id: 'n1', judul: 'SAR Hidayatullah Kerahkan 120 Relawan dalam Operasi Banjir Maluku Tengah', kategori: 'Aksi Tanggap Darurat', tanggal: '2026-12-20', img: '/images/relief.jpg', ringkas: 'Sebanyak 120 relawan SAR Hidayatullah diterjunkan ke wilayah terdampak banjir. Tim gabungan melakukan evakuasi perahu karet, membuka dapur umum, dan mendistribusikan 2.400 paket logistik.', isi: 'Operasi kemanusiaan memasuki hari keenam. Koordinator lapangan melaporkan seluruh titik pengungsian utama telah terjangkau bantuan. Masyarakat dapat memantau realisasi penyaluran dana melalui halaman Laporan Realisasi di portal ini.' },
    { id: 'n2', judul: 'Diklat Water Rescue Batch 12: 87 Relawan Dinyatakan Lulus', kategori: 'Pelatihan', tanggal: '2026-12-08', img: '/images/hero-sar.jpg', ringkas: 'Pelatihan teknik penyelamatan di air selama lima hari di Teluk Ambon ditutup dengan simulasi evakuasi malam hari. Seluruh peserta dinyatakan lulus dan siap bertugas di posko wilayah.', isi: 'Materi diklat meliputi renang penyelamatan, teknik lemparan tali, pengoperasian perahu karet, dan pertolongan pertama pada korban tenggelam. Koperasi SAR Hidayatullah mendukung penuh kebutuhan logistik peserta melalui toko perlengkapan dengan harga khusus anggota.' },
    { id: 'n3', judul: 'Koperasi SAR Hidayatullah Salurkan SHU 2026 Lebih Awal dan Transparan', kategori: 'Koperasi', tanggal: '2026-12-02', img: '/images/relief.jpg', ringkas: 'Pengurus mengumumkan total SHU tahun buku 2026 sebesar Rp 148 juta. Setiap anggota dapat melihat rincian jasa modal dan jasa usahanya secara langsung di dashboard anggota.', isi: 'Pembagian mengikuti komposisi yang disahkan RAT: cadangan 20%, jasa modal 25%, jasa usaha 25%, dana pengurus 10%, dana pendidikan 10%, dan dana sosial/SAR 10%. Transparansi menjadi komitmen utama koperasi.' },
    { id: 'n4', judul: 'Panduan Tas Siaga Bencana untuk Keluarga di Wilayah Pesisir', kategori: 'Edukasi', tanggal: '2026-11-24', img: '/images/hero-sar.jpg', ringkas: 'Siapkan tas siaga berisi dokumen penting, obat-obatan, senter, powerbank, dan makanan siap saji untuk 3 hari. Berikut checklist lengkap dari tim edukasi SAR Hidayatullah.', isi: 'Tas siaga sebaiknya disimpan di tempat mudah dijangkau dekat pintu keluar. Periksa isi setiap enam bulan dan libatkan seluruh anggota keluarga dalam simulasi evakuasi mandiri.' },
  ],

  events: [
    { id: 'e1', judul: 'Diklat Dasar SAR Angkatan 14', tanggal: '2027-01-10', waktu: '08.00 – 16.00 WIT', lokasi: 'Basecamp SAR Hidayatullah, Ambon', jenis: 'Pelatihan', desc: 'Penerimaan dan pelatihan dasar bagi calon relawan: navigasi darat, pertolongan pertama, dan teknik tali-temali.' },
    { id: 'e2', judul: 'Rapat Koordinasi Posko Wilayah Maluku', tanggal: '2027-01-17', waktu: '19.30 WIT', lokasi: 'Sekretariat & Daring (Zoom)', jenis: 'Rapat', desc: 'Koordinasi kesiapsiagaan musim penghujan: pemetaan posko, rotasi piket, dan kesiapan logistik wilayah.' },
    { id: 'e3', judul: 'Bakti Sosial & Layanan Kesehatan Pesisir', tanggal: '2027-01-24', waktu: '09.00 WIT', lokasi: 'Desa Latuhalat, Ambon', jenis: 'Bakti Sosial', desc: 'Pemeriksaan kesehatan gratis, pembagian tas siaga bencana, dan edukasi mitigasi tsunami untuk warga.' },
    { id: 'e4', judul: 'RAT Koperasi Serba Usaha — Tahun Buku 2026', tanggal: '2027-02-07', waktu: '10.00 WIT', lokasi: 'Aula Hidayatullah, Ambon', jenis: 'Rapat', desc: 'Rapat Anggota Tahunan: laporan pertanggungjawaban pengurus, pengesahan SHU, dan pemilihan pengawas.' },
  ],

  shuSettings: {
    tahun: 2026,
    totalShu: 148000000,
    bungaPinjaman: 1.2,
    alokasi: { cadangan: 20, jasaModal: 25, jasaUsaha: 25, pengurus: 10, pendidikan: 10, sosial: 10 },
  },
};

export const WILAYAH = ['Ambon', 'Maluku Tengah', 'Seram Barat', 'Banda Neira', 'Buru', 'Tual', 'Saparua', 'Kepulauan Aru'];
export const KATEGORI_PRODUK = ['Semua', 'Seragam', 'Pakaian & Taktikal', 'Peralatan SAR', 'Camping & Logistik'];
