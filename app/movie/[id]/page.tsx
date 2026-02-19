'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/app/context/AuthContext';

type MovieDetails = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbID: string;
  imdbRating: string;
  Type: string;
};

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const id = params.id as string;
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      router.replace('/login');
      return;
    }
    const fetchMovie = async () => {
      try {
        const res = await fetch(`/api/movies/${id}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Movie not found');
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch {
        setError('Failed to fetch movie');
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id, user, router]);

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4">
        <p className="text-netflix-red text-xl mb-6">{error || 'Movie not found'}</p>
        <Link
          href="/"
          className="bg-netflix-red hover:bg-red-600 px-6 py-2 rounded font-medium"
        >
          Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-netflix-black">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-3xl font-bold text-netflix-red">
          NETFLIX
        </Link>
        <Link
          href="/"
          className="text-gray-300 hover:text-white transition"
        >
          ← Back to Movies
        </Link>
      </header>

      <main className="pt-24 px-8 pb-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 w-full md:w-80">
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <div className="aspect-[2/3] relative rounded-lg overflow-hidden">
                <Image
                  src={movie.Poster}
                  alt={movie.Title}
                  fill
                  className="object-cover"
                  priority
                  sizes="320px"
                />
              </div>
            ) : (
              <div className="aspect-[2/3] bg-netflix-gray rounded-lg flex items-center justify-center text-gray-500">
                No poster
              </div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.Title}</h1>
            <div className="flex flex-wrap gap-4 text-gray-400 mb-6">
              <span>{movie.Year}</span>
              <span>•</span>
              <span>{movie.Rated}</span>
              <span>•</span>
              <span>{movie.Runtime}</span>
              <span>•</span>
              <span>{movie.Genre}</span>
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <>
                  <span>•</span>
                  <span className="text-yellow-500">★ {movie.imdbRating} IMDb</span>
                </>
              )}
            </div>
            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Plot</h2>
                <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
              </div>
            )}
            {movie.Director && movie.Director !== 'N/A' && (
              <div className="mb-4">
                <span className="text-gray-500">Director: </span>
                <span className="text-white">{movie.Director}</span>
              </div>
            )}
            {movie.Actors && movie.Actors !== 'N/A' && (
              <div className="mb-4">
                <span className="text-gray-500">Cast: </span>
                <span className="text-white">{movie.Actors}</span>
              </div>
            )}
            {movie.Released && movie.Released !== 'N/A' && (
              <div>
                <span className="text-gray-500">Released: </span>
                <span className="text-white">{movie.Released}</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
