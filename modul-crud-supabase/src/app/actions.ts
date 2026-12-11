"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const ALLOWED_CATEGORIES = ["Umum", "Kuliah", "Pribadi"] as const;

function normalizeCategory(raw: FormDataEntryValue | null): string {
  const value = String(raw || "").trim();
  if ((ALLOWED_CATEGORIES as readonly string[]).includes(value)) {
    return value;
  }
  return value || "Umum";
}

// 1. READ: Mengambil seluruh catatan diurutkan dari yang terbaru
export async function getNotes() {
  return await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menyimpan catatan baru ke tabel Note
export async function createNote(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = normalizeCategory(formData.get("category"));

  if (!title || !content) return;

  await prisma.note.create({
    data: { title, content, category },
  });

  revalidatePath("/");
}

// 3. UPDATE: Memperbarui judul, kategori, dan isi catatan berdasarkan ID
export async function updateNote(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const rawCategory = formData.get("category");

  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: {
      title,
      content,
      ...(rawCategory !== null
        ? { category: normalizeCategory(rawCategory) }
        : {}),
    },
  });

  revalidatePath("/");
}

// 4. DELETE: Menghapus catatan berdasarkan ID
export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.note.delete({
    where: { id },
  });

  revalidatePath("/");
}
