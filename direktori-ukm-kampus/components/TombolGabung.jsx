// components/TombolGabung.jsx
'use client';

import { useState } from 'react';

export default function TombolGabung({ namaUkm, statusRekrutmen, anggotaAwal = 0 }) {
  const [terdaftar, setTerdaftar] = useState(false);
  const [totalAnggota, setTotalAnggota] = useState(anggotaAwal);

  const isOpen = statusRekrutmen === 'Buka';

  function handleKlik() {
    if (!isOpen) return;

    if (terdaftar) {
      setTerdaftar(false);
      setTotalAnggota((prev) => prev - 1);
    } else {
      setTerdaftar(true);
      setTotalAnggota((prev) => prev + 1);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        {isOpen ? (
          <button
            type="button"
            onClick={handleKlik}
            className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition shadow-sm ${
              terdaftar
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
          >
            {terdaftar ? '✓ Kamu Sudah Mendaftar' : '+ Daftar Gabung UKM'}
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-lg bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
          >
            Pendaftaran Sedang Ditutup
          </button>
        )}

        <span className="text-sm text-slate-600">
          <strong>{totalAnggota}</strong> mahasiswa tercatat aktif di <strong>{namaUkm}</strong>
        </span>
      </div>

      {terdaftar && (
        <p className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 animate-fade-in">
          🎉 <strong>Pendaftaran Berhasil!</strong> Kamu akan dihubungi oleh pengurus divisi kaderisasi melalui WhatsApp / Email untuk jadwal wawancara awal.
        </p>
      )}
    </div>
  );
}
