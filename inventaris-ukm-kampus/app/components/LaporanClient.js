// app/components/LaporanClient.js
'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = [
  { nama: 'Dokumentasi', warna: 'bg-blue-600', bgSoft: 'bg-blue-50 text-blue-700' },
  { nama: 'Multimedia', warna: 'bg-purple-600', bgSoft: 'bg-purple-50 text-purple-700' },
  { nama: 'Audio', warna: 'bg-amber-500', bgSoft: 'bg-amber-50 text-amber-700' },
  { nama: 'Lapangan', warna: 'bg-emerald-500', bgSoft: 'bg-emerald-50 text-emerald-700' },
];

export default function LaporanClient() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function muat() {
      try {
        const res = await fetch('/api/inventaris');
        const json = await res.json();
        setData(json.data || []);
      } finally {
        setLoading(false);
      }
    }
    muat();
  }, []);

  const totalUnit = data.reduce((sum, item) => sum + item.stok, 0);
  const alatDipinjam = data.filter((item) => !item.tersedia);
  const alatTersedia = data.filter((item) => item.tersedia);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#0F1E3D] shadow-xs">
            <span>📊</span>
            <span>Rekapitulasi &amp; Statistik</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F1E3D]">
            Laporan <span className="text-[#1D5CE5]">Inventaris UKM</span>
          </h1>
          <p className="text-sm text-slate-600">
            Ringkasan distribusi stok per kategori dan daftar perlengkapan yang sedang dipinjam.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print cursor-pointer rounded-xl bg-[#1D5CE5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          🖨 Cetak / Unduh Ringkasan Laporan
        </button>
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="h-64 animate-pulse rounded-2xl bg-white shadow-sm" />
          <div className="h-64 animate-pulse rounded-2xl bg-white shadow-sm" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Distribusi Stok per Kategori */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-[#0F1E3D]">
              Distribusi Stok per Kategori
            </h2>
            <div className="space-y-4">
              {KATEGORI_LIST.map((kat) => {
                const items = data.filter((d) => d.kategori === kat.nama);
                const unitKat = items.reduce((s, d) => s + d.stok, 0);
                const persen = totalUnit > 0 ? Math.round((unitKat / totalUnit) * 100) : 0;

                return (
                  <div key={kat.nama} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className={`rounded-full px-2.5 py-0.5 ${kat.bgSoft}`}>
                        {kat.nama} ({items.length} jenis)
                      </span>
                      <span className="text-[#0F1E3D]">
                        {unitKat} unit ({persen}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${kat.warna}`}
                        style={{ width: `${persen}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center">
              <div>
                <div className="text-xl font-extrabold text-[#0F1E3D]">{data.length}</div>
                <div className="text-xs text-slate-500">Total Jenis</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-emerald-600">{alatTersedia.length}</div>
                <div className="text-xs text-slate-500">Tersedia</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-500">{alatDipinjam.length}</div>
                <div className="text-xs text-slate-500">Dipinjam</div>
              </div>
            </div>
          </section>

          {/* Daftar Alat yang Sedang Dipinjam */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-[#0F1E3D]">
              Daftar Perlengkapan Sedang Dipinjam
            </h2>
            {alatDipinjam.length === 0 ? (
              <div className="rounded-xl bg-emerald-50 p-6 text-center text-sm font-medium text-emerald-700">
                Semua perlengkapan UKM saat ini dalam kondisi tersedia di gudang.
              </div>
            ) : (
              <div className="space-y-3">
                {alatDipinjam.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50/50 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F1E3D]">{item.nama}</p>
                      <p className="text-xs text-slate-500">
                        Kategori: {item.kategori} • Stok: {item.stok} unit
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                      Dipinjam
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
