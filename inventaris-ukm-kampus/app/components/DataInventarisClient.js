// app/components/DataInventarisClient.js
'use client';

import { useEffect, useState } from 'react';

export default function DataInventarisClient() {
  const [data, setData] = useState([]);
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [urutan, setUrutan] = useState('id-asc');
  const [loading, setLoading] = useState(true);
  const [tersalin, setTersalin] = useState(false);

  useEffect(() => {
    async function muatData() {
      try {
        const res = await fetch('/api/inventaris');
        const json = await res.json();
        setData(json.data || []);
      } finally {
        setLoading(false);
      }
    }
    muatData();
  }, []);

  const dataTerfilter = data
    .filter((item) => {
      if (filterStatus === 'Tersedia') return item.tersedia;
      if (filterStatus === 'Dipinjam') return !item.tersedia;
      return true;
    })
    .sort((a, b) => {
      if (urutan === 'nama-asc') return a.nama.localeCompare(b.nama);
      if (urutan === 'stok-desc') return b.stok - a.stok;
      if (urutan === 'stok-asc') return a.stok - b.stok;
      return a.id - b.id;
    });

  async function handleSalinJson() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(dataTerfilter, null, 2));
      setTersalin(true);
      setTimeout(() => setTersalin(false), 2500);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(dataTerfilter, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventaris-ukm-kampus.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0F1E3D]">
            Tabel Master Data Inventaris
          </h2>
          <p className="text-xs text-slate-500">
            Menampilkan {dataTerfilter.length} dari {data.length} perlengkapan UKM
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F1E3D] focus:border-[#1D5CE5] focus:outline-none"
          >
            <option value="Semua">Semua Status</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Dipinjam">Dipinjam</option>
          </select>

          <select
            value={urutan}
            onChange={(e) => setUrutan(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F1E3D] focus:border-[#1D5CE5] focus:outline-none"
          >
            <option value="id-asc">Urut: ID Awal</option>
            <option value="nama-asc">Urut: Nama (A-Z)</option>
            <option value="stok-desc">Urut: Stok Terbanyak</option>
            <option value="stok-asc">Urut: Stok Tersedikit</option>
          </select>

          <button
            type="button"
            onClick={handleSalinJson}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1E3D] transition hover:bg-slate-50"
          >
            {tersalin ? '✓ JSON Tersalin' : '📋 Salin JSON'}
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="cursor-pointer rounded-xl bg-[#1D5CE5] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            ⬇ Export JSON
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-32 animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Nama Perlengkapan</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Stok</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dataTerfilter.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-slate-500">
                    #{item.id}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#0F1E3D]">
                    {item.nama}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#1D5CE5]">
                      {item.kategori}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {item.stok} unit
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.tersedia
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.tersedia ? '✓ Tersedia' : '✓ Dipinjam'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
