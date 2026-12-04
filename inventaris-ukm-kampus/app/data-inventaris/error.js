// app/data-inventaris/error.js
'use client';

export default function ErrorDataInventaris({ error, reset }) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center shadow-sm">
      <h2 className="text-lg font-bold text-rose-800">
        Gagal Memuat Data &amp; Referensi Alat
      </h2>
      <p className="mt-1 text-sm text-rose-600">{error.message}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 cursor-pointer rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
