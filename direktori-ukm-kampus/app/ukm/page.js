// app/ukm/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function DirektoriUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Direktori Unit Kegiatan Mahasiswa</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih organisasi mahasiswa di bawah untuk melihat rincian profil, jadwal latihan, pembina, serta formulir pendaftaran.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {daftarUkm.map((ukm) => (
          <div
            key={ukm.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                  {ukm.ikon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    ukm.statusRekrutmen === 'Buka'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {ukm.statusRekrutmen === 'Buka' ? '🟢 Rekrutmen Buka' : '🔴 Ditutup'}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                {ukm.nama}
              </h2>
              <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {ukm.kategori}
              </span>
              <p className="mt-3 line-clamp-2 text-sm text-slate-600 leading-relaxed">
                {ukm.deskripsi}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                👥 {ukm.anggotaAktif} Mahasiswa
              </span>
              <Link
                href={`/ukm/${ukm.id}`}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                Lihat Profil
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
