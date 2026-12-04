// app/api/inventaris/[id]/route.js
import { NextResponse } from 'next/server';
import { getSemuaInventaris, setSemuaInventaris } from '@/lib/inventarisStore';

// GET /api/inventaris/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const barang = getSemuaInventaris().find((item) => item.id === Number(id));

  if (!barang) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/inventaris/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = getSemuaInventaris().find((item) => item.id === Number(id));

  if (!barang) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (body.tersedia !== undefined && typeof body.tersedia !== 'boolean') {
      return NextResponse.json(
        { pesan: 'Field tersedia harus berupa boolean.' },
        { status: 400 }
      );
    }

    if (body.stok !== undefined) {
      if (typeof body.stok !== 'number' || Number.isNaN(body.stok) || body.stok < 0) {
        return NextResponse.json(
          { pesan: 'Jumlah stok harus berupa angka minimal 0.' },
          { status: 400 }
        );
      }
      barang.stok = body.stok;
    }

    if (typeof body.tersedia === 'boolean') {
      barang.tersedia = body.tersedia;
    }

    return NextResponse.json(
      { pesan: 'Data inventaris berhasil diperbarui.', data: barang },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/inventaris/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarInventaris = getSemuaInventaris();
  const ada = daftarInventaris.some((item) => item.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaInventaris(daftarInventaris.filter((item) => item.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
