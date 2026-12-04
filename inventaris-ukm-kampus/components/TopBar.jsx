// components/TopBar.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

const notifikasiAwal = [
  {
    id: 1,
    judul: 'Sound System Portable 15 Inch',
    keterangan: 'Sedang dipinjam oleh UKM Musik Kampus.',
    waktu: '10 menit lalu',
    warna: 'bg-amber-500',
  },
  {
    id: 2,
    judul: 'Tenda Dome Kapasitas 4 Orang',
    keterangan: 'Stok 5 unit terverifikasi tersedia di gudang.',
    waktu: '1 jam lalu',
    warna: 'bg-emerald-500',
  },
];

export default function TopBar() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profilOpen, setProfilOpen] = useState(false);

  return (
    <div className="relative z-20 flex items-center justify-end gap-4 px-4 pt-4 sm:px-8 sm:pt-5">
      {/* Tombol Notifikasi */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setNotifOpen(!notifOpen);
            setProfilOpen(false);
          }}
          aria-label="Notifikasi"
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            2
          </span>
        </button>

        {notifOpen && (
          <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-sm font-bold text-[#0F1E3D]">Notifikasi Terbaru</span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1D5CE5]">
                2 Baru
              </span>
            </div>
            <div className="space-y-3">
              {notifikasiAwal.map((n) => (
                <div key={n.id} className="flex items-start gap-2.5 text-xs">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.warna}`} />
                  <div>
                    <p className="font-semibold text-[#0F1E3D]">{n.judul}</p>
                    <p className="text-slate-600">{n.keterangan}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{n.waktu}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profil Dropdown Admin */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setProfilOpen(!profilOpen);
            setNotifOpen(false);
          }}
          className="flex cursor-pointer items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-sm transition hover:bg-slate-50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#11254A] text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-[#0F1E3D]">Admin</span>
          <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {profilOpen && (
          <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
            <Link
              href="/pengaturan"
              onClick={() => setProfilOpen(false)}
              className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#1D5CE5]"
            >
              ⚙ Pengaturan
            </Link>
            <Link
              href="/api/inventaris"
              target="_blank"
              onClick={() => setProfilOpen(false)}
              className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#1D5CE5]"
            >
              🔗 Endpoint JSON
            </Link>
            <hr className="my-1 border-slate-100" />
            <button
              type="button"
              onClick={() => {
                setProfilOpen(false);
                window.dispatchEvent(new CustomEvent('ukm-lock-screen'));
              }}
              className="w-full cursor-pointer rounded-xl px-3.5 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            >
              🔒 Keluar / Kunci Sesi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
