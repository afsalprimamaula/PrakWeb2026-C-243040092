// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang Direktori UKM UNPAS</h1>
        <p className="mt-2 text-slate-600">
          Direktori resmi kemahasiswaan Universitas Pasundan untuk memfasilitasi mahasiswa aktif dalam menemukan komunitas pengembangan minat, bakat seni, riset teknologi, dan olahraga.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Syarat Pendaftaran */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">
            <span>📋</span> Syarat Umum Pendaftaran
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
            <li>Mahasiswa aktif UNPAS (D3/S1) dari semua fakultas.</li>
            <li>Memiliki Kartu Tanda Mahasiswa (KTM) yang masih berlaku.</li>
            <li>Berkomitmen mengikuti latihan rutin dan agenda UKM.</li>
            <li>Maksimal memilih 2 UKM aktif dalam satu periode akademik.</li>
          </ul>
        </div>

        {/* Lokasi Sekretariat */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">
            <span>🏢</span> Sekretariat Bersama UKM
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            <strong>Gedung Student Center (Gedung D) Lantai 2</strong><br />
            Kampus IV Universitas Pasundan<br />
            Jl. Dr. Setiabudi No. 193, Gegerkalong, Kec. Sukasari, Kota Bandung, Jawa Barat 40153.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Jam Layanan Sekretariat: Senin - Jumat, 09.00 - 17.00 WIB
          </p>
        </div>
      </div>

      {/* Alur Rekrutmen */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900 flex items-center gap-2">
          <span>🚀</span> Alur Pendaftaran &amp; Pelantikan Anggota
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm text-slate-600">
          <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100">
            <span className="font-bold text-indigo-600 block mb-1">1. Registrasi Minat</span>
            Pilih UKM berstatus rekrutmen buka dan daftarkan diri melalui sistem portal ini.
          </div>
          <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100">
            <span className="font-bold text-indigo-600 block mb-1">2. Wawancara &amp; Tryout</span>
            Mengikuti sesi pengenalan, wawancara motivasi, atau audisi keterampilan dasar.
          </div>
          <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100">
            <span className="font-bold text-indigo-600 block mb-1">3. Diklat &amp; Pelantikan</span>
            Mengikuti pendidikan dan latihan dasar (Diklat) untuk penetapan nomor anggota resmi.
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/ukm"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Jelajahi Direktori UKM
        </Link>
        <Link
          href="/jadwal"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Lihat Jadwal Latihan
        </Link>
      </div>
    </div>
  );
}
