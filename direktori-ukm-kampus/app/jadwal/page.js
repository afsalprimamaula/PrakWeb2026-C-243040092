// app/jadwal/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function JadwalPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Jadwal Latihan Mingguan UKM</h1>
        <p className="mt-1 text-sm text-slate-600">
          Informasi waktu dan tempat pelaksanaan latihan rutin setiap Unit Kegiatan Mahasiswa di lingkungan Kampus UNPAS.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-4">UKM</th>
              <th scope="col" className="px-4 py-4">Kategori</th>
              <th scope="col" className="px-4 py-4">Jadwal Latihan</th>
              <th scope="col" className="px-4 py-4">Lokasi &amp; Fasilitas</th>
              <th scope="col" className="px-4 py-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {daftarUkm.map((ukm) => (
              <tr key={ukm.id} className="hover:bg-slate-50/80 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-xl flex-shrink-0">
                      {ukm.ikon}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{ukm.nama}</p>
                      <p className="text-xs text-slate-500">{ukm.pembina}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {ukm.kategori}
                  </span>
                </td>
                <td className="px-4 py-4 font-medium text-slate-800">
                  {ukm.jadwalLatihan}
                </td>
                <td className="px-4 py-4 text-xs text-slate-600">
                  {ukm.tempat}
                </td>
                <td className="px-4 py-4 text-center">
                  <Link
                    href={`/ukm/${ukm.id}`}
                    className="inline-block rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white transition"
                  >
                    Detail
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/ukm"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Lihat Profil Seluruh UKM
        </Link>
        <Link
          href="/tentang"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Syarat &amp; Alur Pendaftaran
        </Link>
      </div>
    </div>
  );
}
