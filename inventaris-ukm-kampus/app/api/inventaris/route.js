// app/api/inventaris/route.js
import { NextResponse } from 'next/server';
import { getSemuaInventaris } from '@/lib/inventarisStore';

// GET /api/inventaris, /api/inventaris?cari=kamera, atau /api/inventaris?kategori=Dokumentasi
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaInventaris();

  if (kataKunci) {
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (item) => item.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/inventaris untuk menambah perlengkapan baru
export async function POST(request) {
  try {
    const body = await request.json();
    const nama = (body.nama || '').trim();
    const kategori = (body.kategori || 'Dokumentasi').trim();
    const stok = Number(body.stok);

    if (!nama || !stok || stok <= 0) {
      return NextResponse.json(
        { pesan: 'Nama barang dan jumlah stok minimal 1 wajib diisi.' },
        { status: 400 }
      );
    }

    const daftarInventaris = getSemuaInventaris();
    const idBaru =
      daftarInventaris.length > 0
        ? Math.max(...daftarInventaris.map((item) => item.id)) + 1
        : 1;

    const barangBaru = { id: idBaru, nama, kategori, stok, tersedia: true };
    daftarInventaris.push(barangBaru);

    return NextResponse.json(
      { pesan: 'Barang inventaris berhasil ditambahkan.', data: barangBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
