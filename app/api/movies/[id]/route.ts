import { NextRequest, NextResponse } from 'next/server';

const OMDB_BASE = process.env.OMDB_BASE_URL || 'https://www.omdbapi.com/';
const OMDB_KEY = process.env.OMDB_API_KEY || '516d3dfd';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  if (!id) {
    return NextResponse.json({ error: 'Movie ID required' }, { status: 400 });
  }

  try {
    const url = `${OMDB_BASE}?apikey=${OMDB_KEY}&i=${id}&plot=full`;
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) throw new Error('OMDb API error');
    if (data.Response === 'False') {
      return NextResponse.json({ error: data.Error || 'Movie not found' }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch movie details' },
      { status: 500 }
    );
  }
}
