// app/layout.js
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'Direktori UKM — Universitas Pasundan',
  description: 'Portal resmi eksplorasi dan pendaftaran Unit Kegiatan Mahasiswa (UKM) Universitas Pasundan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          Direktori UKM UNPAS &copy; 2026 — Modul 3 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
