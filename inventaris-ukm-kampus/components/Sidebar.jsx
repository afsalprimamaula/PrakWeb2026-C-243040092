// components/Sidebar.jsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  {
    href: '/',
    label: 'Beranda',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
      </svg>
    ),
  },
  {
    href: '/data-inventaris',
    label: 'Data Inventaris',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    href: '/laporan',
    label: 'Laporan',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h4v8H3v-8zm7-6h4v14h-4V7zm7-4h4v18h-4V3z" />
      </svg>
    ),
  },
  {
    href: '/pengaturan',
    label: 'Pengaturan',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function SidebarContent({ pathname, onNavigate, onLock }) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#11254A] text-white">
      {/* Siluet Gedung Kampus Samar di Bagian Bawah */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full text-white/[0.06]"
        viewBox="0 0 260 150"
        fill="currentColor"
      >
        <path d="M10 150V95h30V75h20V60l70-30 70 30v15h20v20h30v55H10zm45-40h15v18H55v-18zm30 0h15v18H85v-18zm35 0h20v35h-20v-35zm35 0h15v18h-15v-18zm30 0h15v18h-15v-18zM115 62h30v15h-30V62z" />
      </svg>

      {/* Atas: Logo + Navigasi */}
      <div className="relative z-10 px-4 pt-7">
        {/* Header Logo */}
        <Link
          href="/"
          onClick={onNavigate}
          className="mb-8 flex flex-col items-center text-center group"
        >
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 shadow-inner transition group-hover:bg-white/15">
            <svg className="h-9 w-9 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
            </svg>
          </div>
          <span className="text-lg font-extrabold leading-tight tracking-tight text-white">
            Inventaris
            <br />
            UKM Kampus
          </span>
        </Link>

        {/* Menu Navigasi */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  aktif
                    ? 'bg-[#1D5CE5] text-white shadow-md shadow-blue-900/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Tombol Keluar */}
          <button
            type="button"
            onClick={onLock}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Keluar</span>
          </button>
        </nav>
      </div>

      {/* Bawah: Kartu Kaca Transparan */}
      <div className="relative z-10 p-4">
        <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-blue-200">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 014.653-2.52.75.75 0 00-.65-1.352 56.129 56.129 0 00-4.78 2.589 1.858 1.858 0 00-.859 1.228 49.803 49.803 0 00-4.634-1.527.75.75 0 01-.231-1.337A60.653 60.653 0 0111.7 2.805z" />
              <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.877 47.877 0 00-8.104-4.342.75.75 0 01-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 016 13.18v1.27a1.5 1.5 0 00-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.661a6.729 6.729 0 00.551-1.608 1.5 1.5 0 00.14-2.67v-.645a48.549 48.549 0 013.44 1.668 2.25 2.25 0 002.12 0z" />
            </svg>
          </div>
          <p className="text-xs leading-relaxed text-slate-200">
            Kelola inventaris lebih mudah, untuk kampus lebih maju.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [terkunci, setTerkunci] = useState(false);

  useEffect(() => {
    function handleLockEvent() {
      setTerkunci(true);
    }
    window.addEventListener('ukm-lock-screen', handleLockEvent);
    return () => window.removeEventListener('ukm-lock-screen', handleLockEvent);
  }, []);

  return (
    <>
      {/* Top Header Bar Mobile & Tablet (< lg) */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-[#11254A] px-4 py-3 text-white shadow-md lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
            <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
            </svg>
          </div>
          <span className="text-sm font-bold">Inventaris UKM Kampus</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Buka menu navigasi"
          className="cursor-pointer rounded-lg p-2 text-white hover:bg-white/10"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Desktop Fixed Sidebar (>= lg) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 shadow-xl">
        <SidebarContent
          pathname={pathname}
          onNavigate={() => {}}
          onLock={() => setTerkunci(true)}
        />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw] h-full shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup menu"
              className="absolute right-3 top-3 z-20 cursor-pointer rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <SidebarContent
              pathname={pathname}
              onNavigate={() => setDrawerOpen(false)}
              onLock={() => {
                setDrawerOpen(false);
                setTerkunci(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Lock Screen Modal (Saat Keluar diklik) */}
      {terkunci && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3D]/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#1D5CE5]">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-[#0F1E3D]">Sesi Admin Dikunci</h2>
            <p className="mt-2 text-sm text-slate-600">
              Anda telah keluar dari sesi aktif dasbor Inventaris UKM Kampus. Klik tombol di bawah untuk masuk kembali.
            </p>
            <button
              type="button"
              onClick={() => setTerkunci(false)}
              className="mt-6 w-full cursor-pointer rounded-xl bg-[#1D5CE5] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Masuk Kembali ke Dasbor
            </button>
          </div>
        </div>
      )}
    </>
  );
}
