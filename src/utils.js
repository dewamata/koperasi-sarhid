export const rp = (n) => 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
export const rpShort = (n) => {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1e9) return 'Rp ' + (v / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' M';
  if (Math.abs(v) >= 1e6) return 'Rp ' + (v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(v) >= 1e3) return 'Rp ' + Math.round(v / 1e3) + ' rb';
  return rp(v);
};
export const tglID = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
export const initials = (name) => (name || '?').split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
export const uid = () => Math.random().toString(36).slice(2, 9);
export const today = () => new Date().toISOString().slice(0, 10);

// Simulasi pinjaman flat: angsuran = pokok/tenor + pokok*bunga%/bulan
export function simulasi(nominal, tenor, bungaPersen) {
  const n = Number(nominal) || 0;
  const t = Number(tenor) || 1;
  const b = Number(bungaPersen) || 0;
  const pokok = n / t;
  const jasa = n * (b / 100);
  const perBulan = pokok + jasa;
  return {
    pokok: Math.round(pokok),
    jasa: Math.round(jasa),
    perBulan: Math.round(perBulan),
    totalJasa: Math.round(jasa * t),
    totalBayar: Math.round(perBulan * t),
  };
}

// Perhitungan SHU proporsional per PRD
export function hitungSHU(users, settings) {
  const aktif = users.filter((u) => u.status === 'Aktif' && u.role === 'anggota');
  const totalSimpanan = aktif.reduce((s, u) => s + (u.totalSimpanan || 0), 0);
  const totalTransaksi = aktif.reduce((s, u) => s + (u.totalTransaksi || 0), 0);
  const alokasiModal = settings.totalShu * ((settings.alokasi.jasaModal || 0) / 100);
  const alokasiUsaha = settings.totalShu * ((settings.alokasi.jasaUsaha || 0) / 100);
  return aktif.map((u) => {
    const jm = totalSimpanan > 0 ? (u.totalSimpanan / totalSimpanan) * alokasiModal : 0;
    const ju = totalTransaksi > 0 ? (u.totalTransaksi / totalTransaksi) * alokasiUsaha : 0;
    return { user: u, jasaModal: Math.round(jm), jasaUsaha: Math.round(ju), total: Math.round(jm + ju) };
  }).sort((a, b) => b.total - a.total);
}

export function downloadCSV(filename, rows) {
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
