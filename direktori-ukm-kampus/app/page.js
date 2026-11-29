// app/page.js
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function HomePage() {
  const ukmPopuler = daftarUkm.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-indigo-950 p-8 text-white shadow-md">
        <span className="inline-block rounded-full bg-indigo-900/80 px-3.5 py-1 text-xs font-semibold text-indigo-200">
          Biro Kemahasiswaan & Alumni UNPAS
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight">
          Eksplorasi Bakat &amp; Karakter di Kampus UNPAS
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Temukan wadah pengembangan minat, kepemimpinan, dan prestasi kompetitif melalui Unit Kegiatan Mahasiswa (UKM) resmi Universitas Pasundan.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ukm"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 shadow-sm"
          >
            Lihat Semua UKM
          </Link>
          <Link
            href="/jadwal"
            className="rounded-lg border border-indigo-400/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-900"
          >
            Jadwal Latihan
          </Link>
        </div>
      </section>

      {/* Section UKM Populer */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">UKM Pilihan &amp; Terpopuler</h2>
          <Link
            href="/ukm"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
          >
            Semua UKM &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {ukmPopuler.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                    {ukm.ikon}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      ukm.statusRekrutmen === 'Buka'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    Rekrutmen {ukm.statusRekrutmen}
                  </span>
                </div>

                <h3 className="mt-4 font-bold text-slate-900 group-hover:text-indigo-600 transition">
                  {ukm.nama}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{ukm.kategori}</p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-500">
                <span>{ukm.anggotaAktif} Anggota Aktif</span>
                <span className="font-semibold text-indigo-600 group-hover:translate-x-0.5 transition">Detail &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
