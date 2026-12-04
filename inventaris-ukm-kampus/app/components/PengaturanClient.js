// app/components/PengaturanClient.js
'use client';

import { useState } from 'react';

export default function PengaturanClient() {
  const [namaOrganisasi, setNamaOrganisasi] = useState('UKM Universitas Pasundan');
  const [maksHariPinjam, setMaksHariPinjam] = useState('7');
  const [notifikasiOtomatis, setNotifikasiOtomatis] = useState(true);
  const [pesanSukses, setPesanSukses] = useState('');
  const [sedangReset, setSedangReset] = useState(false);

  function handleSimpanPengaturan(e) {
    e.preventDefault();
    setPesanSukses(`Pengaturan untuk "${namaOrganisasi}" berhasil disimpan.`);
    setTimeout(() => setPesanSukses(''), 3500);
  }

  async function handleResetData() {
    setSedangReset(true);
    setPesanSukses('');
    try {
      const res = await fetch('/api/inventaris/reset', { method: 'POST' });
      const json = await res.json();
      if (res.ok) {
        setPesanSukses(json.pesan || 'Data inventaris berhasil dikembalikan ke kondisi awal.');
      }
    } finally {
      setSedangReset(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#0F1E3D] shadow-xs">
          <span>⚙</span>
          <span>Konfigurasi Sistem</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0F1E3D]">
          Pengaturan <span className="text-[#1D5CE5]">Admin &amp; Store</span>
        </h1>
        <p className="text-sm text-slate-600">
          Sesuaikan identitas pengelola inventaris UKM, aturan peminjaman, dan reset data store awal.
        </p>
      </div>

      {pesanSukses && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 shadow-xs">
          ✅ {pesanSukses}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Pengaturan Organisasi */}
        <form
          onSubmit={handleSimpanPengaturan}
          className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-7"
        >
          <h2 className="text-lg font-bold text-[#0F1E3D]">
            Profil Organisasi &amp; Aturan Peminjaman
          </h2>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
              Nama Organisasi / UKM
            </label>
            <input
              type="text"
              value={namaOrganisasi}
              onChange={(e) => setNamaOrganisasi(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F1E3D] focus:border-[#1D5CE5] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
              Maksimal Durasi Peminjaman (Hari)
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={maksHariPinjam}
              onChange={(e) => setMaksHariPinjam(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F1E3D] focus:border-[#1D5CE5] focus:bg-white focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
            <div>
              <span className="block text-sm font-semibold text-[#0F1E3D]">
                Notifikasi Pengingat Otomatis
              </span>
              <span className="text-xs text-slate-500">
                Tampilkan notifikasi saat status alat berubah atau mendekati tenggat.
              </span>
            </div>
            <input
              type="checkbox"
              checked={notifikasiOtomatis}
              onChange={(e) => setNotifikasiOtomatis(e.target.checked)}
              className="h-5 w-5 accent-[#1D5CE5]"
            />
          </label>

          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#1D5CE5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Simpan Pengaturan
          </button>
        </form>

        {/* Kartu Reset Data Store */}
        <section className="flex flex-col justify-between rounded-2xl border border-rose-100 bg-white p-6 shadow-sm lg:col-span-5">
          <div className="space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-[#0F1E3D]">
              Reset Data Store ke Awal
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Mengembalikan seluruh data pada <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">/api/inventaris</code> kembali ke 4 perlengkapan default awal (Kamera, Proyektor, Sound System, dan Tenda Dome).
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetData}
            disabled={sedangReset}
            className="mt-6 w-full cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-60"
          >
            {sedangReset ? 'Mereset Data...' : '🔄 Reset Data Store ke Awal'}
          </button>
        </section>
      </div>
    </div>
  );
}
