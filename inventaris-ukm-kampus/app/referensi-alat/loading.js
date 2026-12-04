// app/referensi-alat/loading.js
export default function LoadingReferensiAlat() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Sedang memuat referensi perangkat dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-40 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
