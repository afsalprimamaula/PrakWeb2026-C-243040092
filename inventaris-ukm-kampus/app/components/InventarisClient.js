// app/components/InventarisClient.js
'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Dokumentasi', 'Multimedia', 'Audio', 'Lapangan'];

function getGambarAlat(barang) {
  if (barang.id === 1) return '/images/kamera.svg';
  if (barang.id === 2) return '/images/proyektor.svg';
  if (barang.id === 3) return '/images/sound-system.svg';
  if (barang.id === 4) return '/images/tenda.svg';

  switch (barang.kategori) {
    case 'Multimedia':
      return '/images/proyektor.svg';
    case 'Audio':
      return '/images/sound-system.svg';
    case 'Lapangan':
      return '/images/tenda.svg';
    default:
      return '/images/kamera.svg';
  }
}

function getBadgeKategori(kategori) {
  switch (kategori) {
    case 'Multimedia':
      return {
        bg: 'bg-purple-50 text-purple-700 border-purple-100',
        ikon: '📽️',
      };
    case 'Audio':
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-100',
        ikon: '🔊',
      };
    case 'Lapangan':
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        ikon: '⛺',
      };
    default:
      return {
        bg: 'bg-blue-50 text-blue-700 border-blue-100',
        ikon: '📷',
      };
  }
}

export default function InventarisClient() {
  const [daftarInventaris, setDaftarInventaris] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Dokumentasi');
  const [stok, setStok] = useState('');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { tipe: 'sukses' | 'error', pesan: string }

  // Edit stok inline
  const [editId, setEditId] = useState(null);
  const [stokBaru, setStokBaru] = useState('');

  // Modal Detail via GET /api/inventaris/[id]
  const [detailModal, setDetailModal] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  function tampilkanToast(tipe, pesan) {
    setToast({ tipe, pesan });
    setTimeout(() => {
      setToast((prev) => (prev?.pesan === pesan ? null : prev));
    }, 3500);
  }

  async function muatInventaris(kata = cari, kat = filterKategori) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);

      const res = await fetch(`/api/inventaris?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat data inventaris.');
      const json = await res.json();
      setDaftarInventaris(json.data);
    } catch (err) {
      tampilkanToast('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/inventaris');
        if (!res.ok) throw new Error('Gagal memuat data inventaris.');
        const json = await res.json();
        setDaftarInventaris(json.data);
      } catch (err) {
        tampilkanToast('error', err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    const res = await fetch('/api/inventaris', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, stok: Number(stok) }),
    });
    const json = await res.json();
    if (!res.ok) {
      tampilkanToast('error', json.pesan || 'Gagal menambahkan barang inventaris.');
      return;
    }
    setNama('');
    setStok('');
    tampilkanToast('sukses', json.pesan || 'Barang berhasil ditambahkan!');
    muatInventaris(cari, filterKategori);
  }

  async function handleToggleStatus(barang) {
    const res = await fetch(`/api/inventaris/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tersedia: !barang.tersedia }),
    });
    const json = await res.json();
    if (!res.ok) {
      tampilkanToast('error', json.pesan || 'Gagal mengubah status peminjaman.');
      return;
    }
    tampilkanToast('sukses', `Status "${barang.nama}" berhasil diperbarui.`);
    muatInventaris(cari, filterKategori);
  }

  async function handleSimpanStok(e, id) {
    e.preventDefault();
    const angkaStok = Number(stokBaru);
    if (stokBaru === '' || Number.isNaN(angkaStok) || angkaStok < 0) {
      tampilkanToast('error', 'Jumlah stok harus berupa angka minimal 0.');
      return;
    }

    const res = await fetch(`/api/inventaris/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stok: angkaStok }),
    });
    const json = await res.json();
    if (!res.ok) {
      tampilkanToast('error', json.pesan || 'Gagal memperbarui stok barang.');
      return;
    }

    setEditId(null);
    setStokBaru('');
    tampilkanToast('sukses', json.pesan || 'Stok barang berhasil diperbarui.');
    muatInventaris(cari, filterKategori);
  }

  async function handleHapus(barang) {
    const res = await fetch(`/api/inventaris/${barang.id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      tampilkanToast('error', json.pesan || 'Gagal menghapus barang inventaris.');
      return;
    }
    tampilkanToast('sukses', json.pesan || `Barang "${barang.nama}" dihapus.`);
    muatInventaris(cari, filterKategori);
  }

  async function handleBukaDetail(id) {
    setLoadingDetail(true);
    try {
      const res = await fetch(`/api/inventaris/${id}`);
      const json = await res.json();
      if (!res.ok) {
        tampilkanToast('error', json.pesan || 'Gagal mengambil detail barang.');
        return;
      }
      setDetailModal(json.data);
    } catch {
      tampilkanToast('error', 'Terjadi kesalahan saat mengambil detail barang.');
    } finally {
      setLoadingDetail(false);
    }
  }

  const totalTersedia = daftarInventaris.filter((item) => item.tersedia).length;
  const totalDipinjam = daftarInventaris.length - totalTersedia;
  const totalUnitStok = daftarInventaris.reduce((sum, item) => sum + item.stok, 0);

  return (
    <div className="space-y-6">
      {/* Toast Notifikasi */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold shadow-xl transition ${
            toast.tipe === 'error'
              ? 'bg-rose-600 text-white'
              : 'bg-[#11254A] text-white'
          }`}
        >
          <span>{toast.tipe === 'error' ? '⚠️' : '✅'}</span>
          <span>{toast.pesan}</span>
        </div>
      )}

      {/* 1. Hero Header & 4 Kartu KPI Statistik */}
      <div className="grid grid-cols-1 items-center gap-6 xl:grid-cols-12">
        {/* Kiri: Judul & Pill Badge */}
        <div className="space-y-3 xl:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#0F1E3D] shadow-xs backdrop-blur-xs">
            <svg className="h-4 w-4 text-[#1D5CE5]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
            </svg>
            <span>Inventaris UKM Kampus</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            <span className="block text-[#0F1E3D]">Inventaris &amp; Peminjaman</span>
            <span className="block text-[#1D5CE5]">Alat UKM</span>
          </h1>

          <p className="max-w-lg text-sm leading-relaxed text-slate-600">
            Kelola ketersediaan dan stok perlengkapan UKM melalui Route Handler{' '}
            <code className="rounded bg-white/70 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#11254A]">
              /api/inventaris
            </code>
            .
          </p>
        </div>

        {/* Kanan: 4 Kartu KPI Statistik */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:col-span-6">
          {/* Jenis Alat */}
          <div className="rounded-2xl border-t-4 border-blue-600 bg-white p-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-[#0F1E3D]">{daftarInventaris.length}</div>
            <div className="text-xs font-medium text-slate-500">Jenis Alat</div>
          </div>

          {/* Tersedia */}
          <div className="rounded-2xl border-t-4 border-emerald-500 bg-white p-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-[#0F1E3D]">{totalTersedia}</div>
            <div className="text-xs font-medium text-slate-500">Tersedia</div>
          </div>

          {/* Dipinjam */}
          <div className="rounded-2xl border-t-4 border-amber-500 bg-white p-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-500">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-[#0F1E3D]">{totalDipinjam}</div>
            <div className="text-xs font-medium text-slate-500">Dipinjam</div>
          </div>

          {/* Total Unit */}
          <div className="rounded-2xl border-t-4 border-indigo-500 bg-white p-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-[#0F1E3D]">{totalUnitStok}</div>
            <div className="text-xs font-medium text-slate-500">Total Unit</div>
          </div>
        </div>
      </div>

      {/* 2. Kartu Form Tambah Perlengkapan Baru */}
      <form
        onSubmit={handleTambah}
        className="space-y-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F1E3D]">
          <svg className="h-4 w-4 text-[#1D5CE5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span>Tambah Perlengkapan Baru (POST /api/inventaris)</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Input Nama Alat */}
          <div className="relative md:col-span-5">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Nama alat (mis. Tripod Manfrotto)"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3 text-sm text-[#0F1E3D] placeholder:text-slate-400 focus:border-[#1D5CE5] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Dropdown Kategori */}
          <div className="relative md:col-span-3">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3 text-sm font-medium text-[#0F1E3D] focus:border-[#1D5CE5] focus:bg-white focus:outline-none"
            >
              <option value="Dokumentasi">Dokumentasi</option>
              <option value="Multimedia">Multimedia</option>
              <option value="Audio">Audio</option>
              <option value="Lapangan">Lapangan</option>
            </select>
          </div>

          {/* Input Jumlah Stok */}
          <div className="relative md:col-span-2">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-slate-400">
              #
            </span>
            <input
              type="number"
              min="1"
              placeholder="Jumlah stok"
              value={stok}
              onChange={(e) => setStok(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-sm text-[#0F1E3D] placeholder:text-slate-400 focus:border-[#1D5CE5] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Tombol Tambah Barang */}
          <button
            type="submit"
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D5CE5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 md:col-span-2"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Tambah Barang</span>
          </button>
        </div>
      </form>

      {/* 3. Baris Pencarian & Filter Kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-[260px] flex-1 items-center gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Cari nama alat, misalnya kamera atau proyektor..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  muatInventaris(cari, filterKategori);
                }
              }}
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-[#0F1E3D] shadow-xs placeholder:text-slate-400 focus:border-[#1D5CE5] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => muatInventaris(cari, filterKategori)}
            className="cursor-pointer rounded-full bg-[#11254A] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatInventaris(cari, kat);
              }}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                filterKategori === kat
                  ? 'border-blue-200 bg-[#DBEAFE] text-[#1D5CE5]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Grid Kartu Perlengkapan */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-40 animate-pulse rounded-2xl bg-white/80 shadow-xs" />
          ))}
        </div>
      ) : daftarInventaris.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-500">
            Tidak ada perlengkapan yang cocok dengan pencarian atau filter Anda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {daftarInventaris.map((barang) => {
            const katStyle = getBadgeKategori(barang.kategori);

            return (
              <div
                key={barang.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:p-5"
              >
                {/* Thumbnail Kiri */}
                <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#EDF3FC] sm:w-32">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getGambarAlat(barang)}
                    alt={barang.nama}
                    className="h-28 w-28 object-contain"
                  />
                </div>

                {/* Konten Kanan */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    {/* Baris Atas */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${katStyle.bg}`}
                      >
                        <span>{katStyle.ikon}</span>
                        <span>{barang.kategori}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            barang.tersedia
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          <span
                            className={`flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] text-white ${
                              barang.tersedia ? 'bg-emerald-500' : 'bg-amber-500'
                            }`}
                          >
                            ✓
                          </span>
                          <span>{barang.tersedia ? 'Tersedia' : 'Dipinjam'}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => handleBukaDetail(barang.id)}
                          title="Lihat detail barang (GET /api/inventaris/[id])"
                          className="cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 7a2 2 0 100-4 2 2 0 000 4zm0 7a2 2 0 100-4 2 2 0 000 4zm0 7a2 2 0 100-4 2 2 0 000 4z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Baris Tengah */}
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#0F1E3D]">
                      {barang.nama}
                    </h3>

                    {editId === barang.id ? (
                      <form
                        onSubmit={(e) => handleSimpanStok(e, barang.id)}
                        className="mt-2 flex flex-wrap items-center gap-2"
                      >
                        <input
                          type="number"
                          min="0"
                          value={stokBaru}
                          onChange={(e) => setStokBaru(e.target.value)}
                          placeholder="Stok"
                          className="w-24 rounded-lg border border-blue-300 bg-slate-50 px-2.5 py-1 text-sm font-semibold text-[#0F1E3D] focus:border-[#1D5CE5] focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded-lg bg-[#1D5CE5] px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditId(null);
                            setStokBaru('');
                          }}
                          className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          Batal
                        </button>
                      </form>
                    ) : (
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-600">
                        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <span>Stok: {barang.stok} unit</span>
                      </p>
                    )}
                  </div>

                  {/* Baris Tombol Aksi */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(barang)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F1E3D] transition hover:bg-slate-50"
                    >
                      <span>👁</span>
                      <span>
                        {barang.tersedia ? 'Tandai Dipinjam (PATCH)' : 'Tandai Tersedia (PATCH)'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditId(barang.id);
                        setStokBaru(String(barang.stok));
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F1E3D] transition hover:bg-slate-50"
                    >
                      <span>✏</span>
                      <span>Edit Stok</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleHapus(barang)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                      <span>🗑</span>
                      <span>Hapus (DELETE)</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Detail Barang (GET /api/inventaris/[id]) */}
      {(detailModal || loadingDetail) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            {loadingDetail ? (
              <p className="py-8 text-center text-sm font-medium text-slate-600">
                Mengambil detail barang dari /api/inventaris...
              </p>
            ) : (
              detailModal && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-bold text-[#0F1E3D]">
                      Detail Perlengkapan #{detailModal.id}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setDetailModal(null)}
                      className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#EDF3FC]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getGambarAlat(detailModal)}
                        alt={detailModal.nama}
                        className="h-16 w-16 object-contain"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase text-[#1D5CE5]">
                        {detailModal.kategori}
                      </span>
                      <h3 className="text-base font-bold text-[#0F1E3D]">
                        {detailModal.nama}
                      </h3>
                      <p className="text-sm text-slate-600">
                        Stok tersedia: <strong>{detailModal.stok} unit</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
                    <span className="text-slate-600">Status Peminjaman</span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                        detailModal.tersedia
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {detailModal.tersedia ? 'Tersedia' : 'Sedang Dipinjam'}
                    </span>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setDetailModal(null)}
                      className="cursor-pointer rounded-xl bg-[#11254A] px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
