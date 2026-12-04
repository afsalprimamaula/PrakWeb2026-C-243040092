// lib/inventarisStore.js
export const dataAwal = [
  { id: 1, nama: 'Kamera Mirrorless Sony A6400', kategori: 'Dokumentasi', stok: 2, tersedia: true },
  { id: 2, nama: 'Proyektor Epson EB-X500', kategori: 'Multimedia', stok: 3, tersedia: true },
  { id: 3, nama: 'Sound System Portable 15 Inch', kategori: 'Audio', stok: 1, tersedia: false },
  { id: 4, nama: 'Tenda Dome Kapasitas 4 Orang', kategori: 'Lapangan', stok: 5, tersedia: true },
];

if (!globalThis.daftarInventarisStore) {
  globalThis.daftarInventarisStore = dataAwal.map((item) => ({ ...item }));
}

export function getSemuaInventaris() {
  return globalThis.daftarInventarisStore;
}

export function setSemuaInventaris(daftarBaru) {
  globalThis.daftarInventarisStore = daftarBaru;
}

export function resetInventaris() {
  globalThis.daftarInventarisStore = dataAwal.map((item) => ({ ...item }));
  return globalThis.daftarInventarisStore;
}
