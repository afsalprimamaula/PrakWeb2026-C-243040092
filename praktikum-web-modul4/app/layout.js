// app/layout.js
import Link from 'next/link';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'KopiKampus, Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="min-h-screen bg-[#FAF8F5] text-stone-900">
        <nav className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
            <Link href="/" className="font-bold text-stone-900">
              KopiKampus
            </Link>
            <div className="flex gap-6 text-sm font-semibold text-stone-700">
              <Link href="/" className="hover:text-stone-950">
                Katalog Menu
              </Link>
              <Link href="/inspirasi" className="hover:text-stone-950">
                Inspirasi Resep (API Publik)
              </Link>
              <Link
                href="/api/menu"
                target="_blank"
                className="hover:text-stone-950"
              >
                JSON API
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}
