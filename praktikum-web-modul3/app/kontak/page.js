// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak & Layanan Pustakawan</h1>
        <p className="mt-2 text-slate-600">
          Butuh bantuan mencari buku, perpanjangan masa pinjam, atau konsultasi referensi tugas akhir?
          Hubungi tim pustakawan BacaKampus melalui kanal resmi berikut.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Operasional Layanan</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li><strong>Senin - Jumat:</strong> 08.00 - 17.00 WIB</li>
            <li><strong>Sabtu:</strong> 09.00 - 14.00 WIB</li>
            <li><strong>Istirahat Siang:</strong> 12.00 - 13.00 WIB</li>
            <li><strong>Minggu &amp; Libur Nasional:</strong> Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li><strong>Koordinator:</strong> Ibu Siti Rahmawati, S.Sos., M.I.Kom.</li>
            <li><strong>Email:</strong> perpustakaan.if@unpas.ac.id</li>
            <li><strong>WhatsApp Layanan:</strong> +62 812-3456-7890</li>
            <li><strong>Meja Sirkulasi:</strong> Gedung B Lantai 1 (Ruang B-102)</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/buku"
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Lihat Katalog Buku
        </Link>
        <Link
          href="/tentang"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          Tentang Ruang Baca
        </Link>
      </div>
    </div>
  );
}
