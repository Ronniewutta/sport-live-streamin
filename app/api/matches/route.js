import { NextResponse } from 'next/server';
import { getMatches } from '@/lib/streamEngine';

export const revalidate = 10;

export async function GET() {
  try {
    const matches = await getMatches();
    return NextResponse.json(matches, {
      headers: {
        'Cache-Control': 'public, max-age=10, s-maxage=10, stale-while-revalidate=30',
      },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 });
  }
}
