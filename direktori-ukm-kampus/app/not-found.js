// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
      <span className="text-5xl block mb-2">🔍</span>
      <p className="text-4xl font-extrabold text-indigo-950">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">
        Halaman atau UKM Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
        Maaf, tautan yang Anda akses tidak tersedia atau Unit Kegiatan Mahasiswa (UKM) yang dicari belum terdaftar di sistem direktori kampus.
      </p>
      <Link
        href="/ukm"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 shadow-sm"
      >
        Kembali ke Direktori UKM
      </Link>
    </div>
  );
}
