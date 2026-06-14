import { NextResponse } from 'next/server';
import { resolveAllStreams } from '@/lib/streamEngine';
import { getMatches } from '@/lib/streamEngine';

export async function GET(request, { params }) {
  try {
    const { matchId } = await params;
    const matches = await getMatches();
    const match = matches.find(m => m.id === matchId);

    const result = await resolveAllStreams(
      match?.title || matchId,
      matchId,
      match?.homeTeam || '',
      match?.awayTeam || '',
    );

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, max-age=30, s-maxage=30, stale-while-revalidate=60',
      },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to resolve streams' }, { status: 500 });
  }
}
