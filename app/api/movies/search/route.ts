import { NextRequest, NextResponse } from 'next/server';

const OMDB_BASE = process.env.OMDB_BASE_URL || 'https://www.omdbapi.com/';
const OMDB_KEY = process.env.OMDB_API_KEY || '516d3dfd';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('s') || 'movie';
  const page = searchParams.get('page') || '1';

  try {
    const url = `${OMDB_BASE}?apikey=${OMDB_KEY}&s=${encodeURIComponent(query)}&page=${page}&type=movie`;
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) throw new Error('OMDb API error');
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { Response: 'False', Error: 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}
