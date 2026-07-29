import { NextResponse } from 'next/server';
import { DISEASES_DATA, CROPS_DATA } from '@/lib/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cropId = searchParams.get('cropId');

  let result = DISEASES_DATA;
  if (cropId) {
    result = result.filter((d) => d.cropId === cropId);
  }

  return NextResponse.json({
    total: result.length,
    cropsCount: CROPS_DATA.length,
    diseases: result
  });
}
