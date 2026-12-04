// app/data-inventaris/loading.js
export default function LoadingDataInventaris() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-6 w-40 animate-pulse rounded-full bg-slate-200" />
        <div className="h-9 w-80 animate-pulse rounded-xl bg-slate-200" />
      </div>
      <div className="h-64 animate-pulse rounded-2xl bg-white shadow-sm" />
      <p className="text-sm font-semibold text-slate-600 animate-pulse">
        Sedang mengambil referensi alat dari API publik DummyJSON...
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-40 animate-pulse rounded-2xl bg-white shadow-sm" />
        ))}
      </div>
    </div>
  );
}
