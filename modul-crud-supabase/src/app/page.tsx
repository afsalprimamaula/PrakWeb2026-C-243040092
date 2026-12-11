import { Suspense } from "react";
import { connection } from "next/server";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

const CATEGORIES = ["Umum", "Kuliah", "Pribadi"] as const;

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  Kuliah: "bg-blue-50 text-blue-700 border-blue-200",
  Pribadi: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Umum: "bg-slate-100 text-slate-700 border-slate-200",
};

async function NotesList() {
  await connection();
  const notes = await getNotes();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">
          Daftar Catatan Tersimpan
        </h2>
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {notes.length} Catatan
        </span>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Belum ada catatan di database. Yuk buat catatan pertamamu di atas!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => {
            const badgeClass =
              CATEGORY_BADGE_STYLES[note.category] ??
              CATEGORY_BADGE_STYLES.Umum;
            const deleteFormId = `delete-note-${note.id}`;

            return (
              <article
                key={note.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 transition hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${badgeClass}`}
                  >
                    {note.category}
                  </span>
                  <time
                    dateTime={new Date(note.createdAt).toISOString()}
                    className="text-xs font-medium text-slate-400"
                  >
                    {new Date(note.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>

                {/* FORMULIR DELETE (terhubung via atribut form agar tombol sejajar rapi) */}
                <form id={deleteFormId} action={deleteNote} className="hidden">
                  <input type="hidden" name="id" value={note.id} />
                </form>

                {/* FORMULIR UPDATE (UBAH CATATAN) */}
                <form action={updateNote} className="space-y-3">
                  <input type="hidden" name="id" value={note.id} />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-slate-500">
                        Judul Catatan
                      </label>
                      <input
                        name="title"
                        defaultValue={note.title}
                        required
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-500">
                        Kategori
                      </label>
                      <select
                        name="category"
                        defaultValue={note.category}
                        aria-label="Kategori catatan"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      >
                        {CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-500">
                      Isi Catatan
                    </label>
                    <textarea
                      name="content"
                      defaultValue={note.content}
                      rows={3}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
                    >
                      Simpan Perubahan
                    </button>
                    <button
                      type="submit"
                      form={deleteFormId}
                      className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                      Hapus Catatan
                    </button>
                  </div>
                </form>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-8 px-4 py-10">
      {/* HEADER */}
      <header className="space-y-1.5">
        <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Modul 5 · ORM &amp; CRUD
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Catatan Praktikum
        </h1>
        <p className="text-sm text-slate-600">
          Aplikasi Catatan Praktikum — Next.js 16, Prisma ORM &amp; Supabase
        </p>
      </header>

      {/* FORMULIR CREATE (TAMBAH CATATAN BARU) */}
      <form
        action={createNote}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-base font-bold text-slate-900">
          Tambah Catatan Baru
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="create-title"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Judul Catatan
            </label>
            <input
              id="create-title"
              name="title"
              placeholder="Contoh: Rangkuman Pertemuan 5 ORM"
              required
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="create-category"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Kategori Catatan
            </label>
            <select
              id="create-category"
              name="category"
              defaultValue="Umum"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="create-content"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Isi Catatan
          </label>
          <textarea
            id="create-content"
            name="content"
            rows={3}
            placeholder="Tulis isi catatan di sini..."
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            + Simpan Catatan
          </button>
        </div>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <Suspense
        fallback={
          <div className="space-y-3">
            <div className="h-6 w-48 animate-pulse rounded-full bg-slate-200" />
            <div className="h-44 animate-pulse rounded-2xl bg-white shadow-sm" />
          </div>
        }
      >
        <NotesList />
      </Suspense>
    </main>
  );
}
