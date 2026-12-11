import { Suspense } from "react";
import Link from "next/link";
import {
  createTugas,
  deleteTugas,
  getDaftarTugas,
  toggleStatusTugas,
  updateTugas,
} from "./actions";

const MATA_KULIAH_LIST = [
  "Praktikum Web",
  "Basis Data",
  "Algoritma & Pemrograman",
  "Rekayasa Perangkat Lunak",
  "Kecerdasan Buatan",
  "Jaringan Komputer",
] as const;

interface HomePageProps {
  searchParams: Promise<{ q?: string }>;
}

async function DaftarTugasSection({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const kataKunci = (q || "").trim();
  const daftarTugas = await getDaftarTugas(kataKunci);

  const totalTugas = daftarTugas.length;
  const totalSelesai = daftarTugas.filter((t) => t.selesai).length;
  const totalBelum = totalTugas - totalSelesai;

  return (
    <div className="space-y-6">
      {/* 3 Kartu Ringkasan Statistik */}
      <section
        id="statistik"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {/* Total Tugas */}
        <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#F4F8FF] to-[#E5EEFF] p-5 shadow-sm">
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-blue-400/15" />
          <div className="relative flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 shadow-xs">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 2a1 1 0 00-1 1v1H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2V3a1 1 0 00-1-1H9zm1 2h4v1h-4V4zm5.707 6.707l-4.5 4.5a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L10.5 13.086l3.793-3.793a1 1 0 111.414 1.414z" />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                TOTAL TUGAS
              </p>
              <p className="mt-0.5 text-3xl font-extrabold text-[#0F172A]">
                {totalTugas}
              </p>
            </div>
          </div>
        </div>

        {/* Selesai */}
        <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-[#F1FCF7] to-[#DCFCEB] p-5 shadow-sm">
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-emerald-400/15" />
          <div className="relative flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                SELESAI
              </p>
              <p className="mt-0.5 text-3xl font-extrabold text-emerald-700">
                {totalSelesai}
              </p>
            </div>
          </div>
        </div>

        {/* Belum Selesai */}
        <div className="relative overflow-hidden rounded-2xl border border-amber-100 bg-gradient-to-br from-[#FFFBF0] to-[#FEF0C7] p-5 shadow-sm">
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-amber-400/20" />
          <div className="relative flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white shadow-xs">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                BELUM SELESAI
              </p>
              <p className="mt-0.5 text-3xl font-extrabold text-amber-700">
                {totalBelum}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulir Pencarian Kata Kunci (SEARCH) */}
      <form
        method="GET"
        action="/"
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative min-w-[240px] flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            type="text"
            name="q"
            defaultValue={kataKunci}
            placeholder="Cari judul tugas atau nama mata kuliah..."
            className="w-full rounded-2xl border border-slate-200/90 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          <span>Cari</span>
        </button>

        {kataKunci && (
          <Link
            href="/"
            className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Reset
          </Link>
        )}
      </form>

      {/* Kartu Daftar Tugas (READ, UPDATE, DELETE) */}
      <section
        id="daftar-tugas"
        className="rounded-2xl border border-white/80 bg-white/95 p-6 shadow-md shadow-blue-900/5 space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <svg
              className="h-5 w-5 text-[#0F172A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
            <h2 className="text-base font-bold text-[#0F172A]">
              {kataKunci ? `Hasil Pencarian "${kataKunci}"` : "Daftar Tugas"}{" "}
              <span className="text-blue-600">({daftarTugas.length})</span>
            </h2>
          </div>
        </div>

        {daftarTugas.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-6 py-10 text-center">
            {/* Ilustrasi Empty State */}
            <svg
              className="mx-auto mb-3 h-20 w-24 text-blue-500"
              viewBox="0 0 120 96"
              fill="none"
            >
              <ellipse cx="60" cy="64" rx="46" ry="22" fill="#E0EAFF" />
              <rect
                x="34"
                y="20"
                width="44"
                height="54"
                rx="8"
                fill="#FFFFFF"
                stroke="#93C5FD"
                strokeWidth="2.5"
              />
              <line
                x1="44"
                y1="34"
                x2="68"
                y2="34"
                stroke="#BFDBFE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="44"
                y1="44"
                x2="64"
                y2="44"
                stroke="#BFDBFE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="44"
                y1="54"
                x2="58"
                y2="54"
                stroke="#BFDBFE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                cx="72"
                cy="56"
                r="13"
                fill="#DBEAFE"
                stroke="#1D4ED8"
                strokeWidth="3"
              />
              <line
                x1="81"
                y1="65"
                x2="92"
                y2="76"
                stroke="#1D4ED8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <p className="text-sm font-bold text-[#0F172A]">
              {kataKunci
                ? `Tidak ada tugas untuk "${kataKunci}".`
                : "Belum ada tugas tersimpan."}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {kataKunci
                ? "Coba kata kunci lain atau klik tombol Reset."
                : "Tambahkan tugas pertama Anda di atas!"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {daftarTugas.map((tugas) => {
              const toggleFormId = `toggle-tugas-${tugas.id}`;
              const deleteFormId = `delete-tugas-${tugas.id}`;

              return (
                <article
                  key={tugas.id}
                  className={`rounded-2xl border p-5 transition space-y-4 ${
                    tugas.selesai
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-slate-200/80 bg-slate-50/50 hover:bg-white"
                  }`}
                >
                  {/* Header Kartu: Status & Tanggal */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${
                          tugas.selesai
                            ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                            : "border-amber-200 bg-amber-100 text-amber-800"
                        }`}
                      >
                        {tugas.selesai ? "✓ Selesai" : "○ Belum Selesai"}
                      </span>
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
                        {tugas.mataKuliah}
                      </span>
                    </div>
                    <time
                      dateTime={new Date(tugas.createdAt).toISOString()}
                      className="text-xs font-medium text-slate-400"
                    >
                      {new Date(tugas.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </time>
                  </div>

                  {/* Form Tersembunyi untuk Toggle Status & Delete */}
                  <form
                    id={toggleFormId}
                    action={toggleStatusTugas}
                    className="hidden"
                  >
                    <input type="hidden" name="id" value={tugas.id} />
                    <input
                      type="hidden"
                      name="selesai"
                      value={String(tugas.selesai)}
                    />
                  </form>
                  <form
                    id={deleteFormId}
                    action={deleteTugas}
                    className="hidden"
                  >
                    <input type="hidden" name="id" value={tugas.id} />
                  </form>

                  {/* Form Edit Judul & Mata Kuliah (UPDATE Teks) */}
                  <form action={updateTugas} className="space-y-3">
                    <input type="hidden" name="id" value={tugas.id} />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-semibold text-slate-500">
                          Judul Tugas
                        </label>
                        <input
                          name="judul"
                          defaultValue={tugas.judul}
                          required
                          className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                            tugas.selesai ? "line-through text-slate-500" : ""
                          }`}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-500">
                          Mata Kuliah
                        </label>
                        <input
                          name="mataKuliah"
                          defaultValue={tugas.mataKuliah}
                          required
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>

                    {/* Tombol Aksi Sejajar */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="submit"
                        form={toggleFormId}
                        className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition ${
                          tugas.selesai
                            ? "border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                            : "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        {tugas.selesai
                          ? "Tandai Belum Selesai"
                          : "Tandai Selesai"}
                      </button>

                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:from-blue-700 hover:to-indigo-700"
                      >
                        Simpan Perubahan
                      </button>

                      <button
                        type="submit"
                        form={deleteFormId}
                        className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                      >
                        Hapus
                      </button>
                    </div>
                  </form>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden pb-14">
      {/* Dekorasi Wave Latar Belakang */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-to-br from-blue-200/60 to-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-tr from-blue-200/50 to-sky-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-8 px-4 pt-5 sm:px-6">
        {/* TOP NAVBAR */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 014.653-2.52.75.75 0 00-.65-1.352 56.129 56.129 0 00-4.78 2.589 1.858 1.858 0 00-.859 1.228 49.803 49.803 0 00-4.634-1.527.75.75 0 01-.231-1.337A60.653 60.653 0 0111.7 2.805z" />
                <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.877 47.877 0 00-8.104-4.342.75.75 0 01-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 016 13.18v1.27a1.5 1.5 0 00-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.661a6.729 6.729 0 00.551-1.608 1.5 1.5 0 00.14-2.67v-.645a48.549 48.549 0 013.44 1.668 2.25 2.25 0 002.12 0z" />
              </svg>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">
              TugasKu
            </span>
          </Link>

          <nav className="flex items-center gap-1 rounded-full border border-white/80 bg-white/90 p-1.5 shadow-sm backdrop-blur-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
              </svg>
              <span>Dashboard</span>
            </Link>
            <span className="text-slate-200">|</span>
            <a
              href="#daftar-tugas"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Tugas
            </a>
            <span className="text-slate-200">|</span>
            <a
              href="#statistik"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Laporan
            </a>
          </nav>

          <div
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-blue-600 shadow-sm"
            title="Mahasiswa Aktif"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </header>

        {/* HERO BANNER */}
        <section className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Daftar Tugas{" "}
              <span className="text-blue-600">Mahasiswa</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              Kelola daftar tugas kuliah secara permanen dengan Next.js 16
              Server Actions, Prisma ORM, dan PostgreSQL Supabase.
            </p>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600" />
          </div>

          {/* Ilustrasi Topi Wisuda, Buku, & Checklist */}
          <div className="hidden justify-end md:col-span-4 md:flex">
            <svg
              className="h-36 w-48 drop-shadow-sm"
              viewBox="0 0 220 150"
              fill="none"
            >
              <ellipse cx="110" cy="132" rx="82" ry="12" fill="#DCE7FE" />
              {/* Buku Biru */}
              <rect
                x="32"
                y="92"
                width="102"
                height="26"
                rx="6"
                fill="#2563EB"
              />
              <rect
                x="38"
                y="96"
                width="88"
                height="18"
                rx="4"
                fill="#60A5FA"
                opacity="0.35"
              />
              {/* Buku Putih */}
              <rect
                x="44"
                y="70"
                width="88"
                height="22"
                rx="5"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="2"
              />
              {/* Topi Wisuda */}
              <path
                d="M88 22L44 42L88 60L132 42L88 22Z"
                fill="#1E293B"
              />
              <path
                d="M62 50V66C62 72 74 76 88 76C102 76 114 72 114 66V50L88 60L62 50Z"
                fill="#0F172A"
              />
              <line
                x1="126"
                y1="44"
                x2="126"
                y2="68"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
              <circle cx="126" cy="70" r="3" fill="#F59E0B" />
              {/* Kartu Checklist */}
              <rect
                x="138"
                y="42"
                width="58"
                height="74"
                rx="10"
                fill="#FFFFFF"
                stroke="#BFDBFE"
                strokeWidth="2.5"
                transform="rotate(6 138 42)"
              />
              <circle cx="152" cy="60" r="5" fill="#2563EB" />
              <circle cx="150" cy="78" r="5" fill="#2563EB" />
              <circle cx="148" cy="96" r="5" fill="#2563EB" />
              <line
                x1="162"
                y1="61"
                x2="184"
                y2="63"
                stroke="#93C5FD"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="160"
                y1="79"
                x2="182"
                y2="81"
                stroke="#93C5FD"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="158"
                y1="97"
                x2="180"
                y2="99"
                stroke="#93C5FD"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </section>

        {/* FORMULIR CREATE (TAMBAH TUGAS BARU) */}
        <form
          action={createTugas}
          className="space-y-4 rounded-2xl border border-white/80 bg-white/95 p-6 shadow-md shadow-blue-900/5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-xs">
              +
            </span>
            <h2 className="text-base font-bold text-[#0F172A]">
              Tambah Tugas Baru
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="create-judul"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#0F172A]"
              >
                <svg
                  className="h-3.5 w-3.5 text-slate-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>Judul Tugas</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </span>
                <input
                  id="create-judul"
                  name="judul"
                  placeholder="Contoh: Laporan Praktikum Modul 5 ORM"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="create-matkul"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#0F172A]"
              >
                <svg
                  className="h-3.5 w-3.5 text-slate-600"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
                </svg>
                <span>Mata Kuliah</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600">
                  🎓
                </span>
                <select
                  id="create-matkul"
                  name="mataKuliah"
                  defaultValue="Praktikum Web"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {MATA_KULIAH_LIST.map((mk) => (
                    <option key={mk} value={mk}>
                      {mk}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
            >
              <span>+ Simpan Tugas</span>
              <span>›</span>
            </button>
          </div>
        </form>

        {/* STATISTIK, PENCARIAN & DAFTAR TUGAS */}
        <Suspense
          fallback={
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-24 animate-pulse rounded-2xl bg-white/80 shadow-sm"
                  />
                ))}
              </div>
              <div className="h-44 animate-pulse rounded-2xl bg-white/80 shadow-sm" />
            </div>
          }
        >
          <DaftarTugasSection searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
