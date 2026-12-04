// app/layout.js
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import './globals.css';

export const metadata = {
  title: 'Inventaris UKM Kampus — Dasbor Manajemen Perlengkapan',
  description:
    'Sistem Inventaris & Peminjaman Perlengkapan UKM Kampus berbasis Next.js 16 App Router dan Route Handlers API.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#F3F7FD] text-[#0F1E3D] antialiased">
        <div className="min-h-screen lg:flex">
          <Sidebar />
          <div className="relative flex min-h-screen flex-1 flex-col lg:pl-64">
            {/* Aksen Gelombang Gradasi Biru Lembut di Bagian Atas */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#DCE9FE] via-[#EEF4FF] to-transparent" />
            <TopBar />
            <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-3 sm:px-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
