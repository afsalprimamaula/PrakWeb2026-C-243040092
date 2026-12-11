"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ & SEARCH: Ambil daftar tugas dengan filter kata kunci (contains)
export async function getDaftarTugas(kataKunci?: string) {
  const q = (kataKunci || "").trim();

  return await prisma.tugas.findMany({
    where: q
      ? {
          OR: [
            { judul: { contains: q, mode: "insensitive" } },
            { mataKuliah: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [{ selesai: "asc" }, { createdAt: "desc" }],
  });
}

// 2. CREATE: Tambah tugas baru
export async function createTugas(formData: FormData) {
  const judul = String(formData.get("judul") || "").trim();
  const mataKuliah = String(formData.get("mataKuliah") || "").trim();

  if (!judul || !mataKuliah) return;

  await prisma.tugas.create({
    data: {
      judul,
      mataKuliah,
      selesai: false,
    },
  });

  revalidatePath("/");
}

// 3. UPDATE (Boolean): Ubah status selesai (!selesai) berdasarkan ID
export async function toggleStatusTugas(formData: FormData) {
  const id = Number(formData.get("id"));
  const selesaiSaatIni = formData.get("selesai") === "true";

  if (!id) return;

  await prisma.tugas.update({
    where: { id },
    data: { selesai: !selesaiSaatIni },
  });

  revalidatePath("/");
}

// 4. UPDATE (Teks): Edit judul & mata kuliah berdasarkan ID
export async function updateTugas(formData: FormData) {
  const id = Number(formData.get("id"));
  const judul = String(formData.get("judul") || "").trim();
  const mataKuliah = String(formData.get("mataKuliah") || "").trim();

  if (!id || !judul || !mataKuliah) return;

  await prisma.tugas.update({
    where: { id },
    data: { judul, mataKuliah },
  });

  revalidatePath("/");
}

// 5. DELETE: Hapus tugas berdasarkan ID
export async function deleteTugas(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.tugas.delete({
    where: { id },
  });

  revalidatePath("/");
}
