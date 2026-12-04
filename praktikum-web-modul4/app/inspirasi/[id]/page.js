// app/inspirasi/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    notFound();
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <Link
        href="/inspirasi"
        className="inline-block text-sm font-semibold text-stone-700 hover:text-stone-950 underline"
      >
        &larr; Kembali ke Inspirasi Resep
      </Link>

      <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-stone-100 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
              {resep.cuisine}
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
              ★ {resep.rating}
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
              ⏱ Persiapan: {resep.prepTimeMinutes} menit
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
              Level: {resep.difficulty}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-stone-900 pt-1">{resep.name}</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-base font-bold text-stone-900 mb-3">
              Bahan-bahan (Ingredients)
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-stone-700">
              {resep.ingredients?.map((bahan, idx) => (
                <li key={idx}>{bahan}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold text-stone-900 mb-3">
              Langkah Pembuatan (Instructions)
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-stone-700 leading-relaxed">
              {resep.instructions?.map((langkah, idx) => (
                <li key={idx}>{langkah}</li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </section>
  );
}
