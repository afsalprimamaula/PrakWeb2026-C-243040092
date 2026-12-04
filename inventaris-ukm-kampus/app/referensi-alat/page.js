// app/referensi-alat/page.js
import Link from 'next/link';

export default async function HalamanReferensiAlat() {
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data referensi perangkat dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarAlat = hasil.products || [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Referensi Harga &amp; Spesifikasi Alat (API Publik)
          </h1>
          <p className="text-sm text-slate-600">
            Data diambil langsung di Server Component dari dummyjson.com/products.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-semibold text-blue-600 underline hover:text-blue-800"
        >
          Kembali ke Inventaris UKM
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {daftarAlat.map((alat) => (
          <article
            key={alat.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 uppercase text-slate-600">
                  {alat.category}
                </span>
                <span className="text-amber-600">★ {alat.rating}</span>
              </div>
              <h2 className="mt-2.5 text-base font-bold text-slate-900">
                {alat.title}
              </h2>
              {alat.brand && (
                <p className="text-xs font-medium text-slate-500">
                  Merek: {alat.brand}
                </p>
              )}
              <p className="mt-2 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                {alat.description}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm font-bold text-blue-600">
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
  );
}
