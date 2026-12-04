// app/api/inventaris/reset/route.js
import { NextResponse } from 'next/server';
import { resetInventaris } from '@/lib/inventarisStore';

export async function POST() {
  const data = resetInventaris();
  return NextResponse.json(
    { pesan: 'Data inventaris berhasil dikembalikan ke kondisi awal.', data },
    { status: 200 }
  );
}
