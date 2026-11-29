// app/ukm/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUkm } from '@/data/ukm';
import TombolGabung from '@/components/TombolGabung';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({ params }) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
      >
        &larr; Kembali ke Direktori UKM
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-4xl shadow-inner">
            {ukm.ikon}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                {ukm.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  ukm.statusRekrutmen === 'Buka'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {ukm.statusRekrutmen === 'Buka' ? '🟢 Rekrutmen Terbuka' : '🔴 Pendaftaran Ditutup'}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {ukm.nama}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Dosen Pembina: <strong>{ukm.pembina}</strong>
            </p>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-slate-700">
          {ukm.deskripsi}
        </p>

        {/* Info Jadwal & Tempat */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              📅 Jadwal Latihan Rutin
            </span>
            <p className="font-semibold text-slate-900">{ukm.jadwalLatihan}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              📍 Lokasi / Basecamp
            </span>
            <p className="font-semibold text-slate-900">{ukm.tempat}</p>
          </div>
        </div>

        {/* Komponen Interaktif Client: Tombol Gabung */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <TombolGabung
            namaUkm={ukm.nama}
            statusRekrutmen={ukm.statusRekrutmen}
            anggotaAwal={ukm.anggotaAktif}
          />
        </div>
      </article>
    </div>
  );
}
