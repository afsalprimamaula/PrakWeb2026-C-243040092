// app/data-inventaris/page.js
import Link from 'next/link';
import DataInventarisClient from '../components/DataInventarisClient';

export default async function DataInventarisPage() {
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil katalog referensi alat dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const produkPublik = hasil.products || [];

  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#0F1E3D] shadow-xs">
            <span>📄</span>
            <span>Master Data &amp; API Publik</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F1E3D]">
            Data Inventaris &amp; <span className="text-[#1D5CE5]">Referensi Alat</span>
          </h1>
          <p className="text-sm text-slate-600">
            Kelola tabel master inventaris internal dan bandingkan dengan katalog referensi perangkat dari API publik.
          </p>
        </div>

        <Link
          href="/api/inventaris"
          target="_blank"
          className="rounded-xl bg-[#11254A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          🔗 Buka Endpoint JSON
        </Link>
      </div>

      {/* Tabel Master Data Inventaris (Client Component) */}
      <DataInventarisClient />

      {/* Katalog Referensi Alat dari API Publik Gratis (Server Component) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F1E3D]">
            Katalog Referensi Alat (API Publik Gratis)
          </h2>
          <p className="text-xs text-slate-600">
            Data diambil langsung di Server Component dari{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[#11254A]">
              https://dummyjson.com/products?limit=6
            </code>
            .
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {produkPublik.map((alat) => (
            <article
              key={alat.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 uppercase text-[#1D5CE5]">
                    {alat.category}
                  </span>
                  <span className="text-amber-600">★ {alat.rating}</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[#0F1E3D]">
                  {alat.title}
                </h3>
                {alat.brand && (
                  <p className="text-xs font-medium text-slate-500">
                    Merek: {alat.brand}
                  </p>
                )}
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {alat.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-sm font-bold text-[#1D5CE5]">
                  USD ${alat.price}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Stok Katalog: {alat.stock}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
