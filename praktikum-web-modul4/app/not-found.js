// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center shadow-sm">
      <p className="text-4xl font-extrabold text-stone-900">404</p>
      <h1 className="mt-3 text-xl font-bold text-stone-900">
        Halaman atau Resep Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Maaf, alamat atau ID data yang Anda akses tidak tersedia.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Kembali ke Katalog Menu
        </Link>
        <Link
          href="/inspirasi"
          className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
        >
          Lihat Inspirasi Resep
        </Link>
      </div>
    </div>
  );
}
