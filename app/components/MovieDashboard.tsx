'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/app/context/AuthContext';

type User = { email: string; name: string };

type Movie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

type SearchResponse = {
  Search?: Movie[];
  totalResults?: string;
  Response: string;
  Error?: string;
};

type Props = { user: User };

export default function MovieDashboard({ user }: Props) {
  const { logout } = useAuth();
  const [search, setSearch] = useState('movie');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = useCallback(async (q: string, p: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `/api/movies/search?s=${encodeURIComponent(q)}&page=${p}`
      );
      const data: SearchResponse = await res.json();
      if (data.Response === 'False') {
        setError(data.Error || 'Failed to fetch movies');
        setMovies([]);
      } else {
        setMovies(data.Search || []);
        setTotalResults(parseInt(data.totalResults || '0', 10));
      }
    } catch (err) {
      setError('Failed to fetch movies');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies(search, page);
  }, [search, page, fetchMovies]);

  const totalPages = Math.ceil(totalResults / 10);
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <div className="min-h-screen bg-netflix-black">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-3xl font-bold text-netflix-red">
          NETFLIX
        </Link>
        <div className="flex items-center gap-6">
          <span className="text-gray-300">Hi, {user.name}</span>
          <button
            onClick={logout}
            className="bg-netflix-red hover:bg-red-600 px-4 py-2 rounded font-medium transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="pt-24 px-8 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Discover Movies</h1>
          <div className="flex gap-4 items-center flex-wrap">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search movies..."
              className="bg-netflix-gray rounded py-3 px-4 w-80 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-netflix-red"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-pulse">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[2/3] bg-netflix-gray rounded-lg"
              />
            ))}
          </div>
        ) : error ? (
          <p className="text-netflix-red text-xl">{error}</p>
        ) : (
          <>
            <p className="text-gray-400 mb-6">
              {totalResults} movies found
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {movies.map((movie) => (
                <Link
                  key={movie.imdbID}
                  href={`/movie/${movie.imdbID}`}
                  className="group"
                >
                  <div className="aspect-[2/3] relative rounded-lg overflow-hidden bg-netflix-gray">
                    {movie.Poster && movie.Poster !== 'N/A' ? (
                      <Image
                        src={movie.Poster}
                        alt={movie.Title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
                        No poster
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                      <span className="font-medium">{movie.Title}</span>
                    </div>
                  </div>
                  <p className="mt-2 font-medium truncate">{movie.Title}</p>
                  <p className="text-gray-500 text-sm">{movie.Year}</p>
                </Link>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex gap-4 mt-12 justify-center items-center">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!hasPrev}
                  className="bg-netflix-red hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2 rounded font-medium"
                >
                  Previous
                </button>
                <span className="text-gray-400">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={!hasNext}
                  className="bg-netflix-red hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2 rounded font-medium"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
