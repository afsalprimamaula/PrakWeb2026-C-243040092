// app/ukm/layout.js
// Nested Layout khusus untuk rute /ukm dan /ukm/[id]:
// Banner Open Recruitment di bawah otomatis muncul di halaman katalog direktori maupun detail profil tiap UKM.
export default function UkmLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 px-5 py-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-xl">📢</span>
          <div>
            <p className="text-sm font-bold text-indigo-950">
              Periode Open Recruitment UKM Semester Genap 2026 Sedang Dibuka!
            </p>
            <p className="mt-1 text-xs text-indigo-800/80 leading-relaxed">
              Mahasiswa baru maupun tingkat atas dapat mendaftar pada UKM yang berstatus rekrutmen <strong>Buka</strong>. Pilih UKM yang sesuai minatmu untuk melihat jadwal latihan dan bergabung secara langsung.
            </p>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
