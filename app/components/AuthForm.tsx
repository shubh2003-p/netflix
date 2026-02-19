'use client';

import React, { useState } from 'react';
import Link from 'next/link';

type User = { email: string; name: string };

type Mode = 'signup' | 'login';

type AuthFormProps = {
  mode: Mode;
  onLoginSuccess?: (user: User) => void;
};

export default function AuthForm({ mode, onLoginSuccess }: AuthFormProps) {
  const isSignup = mode === 'signup';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const body = isSignup
        ? { email, password, name }
        : { email, password };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || (isSignup ? 'Sign up failed' : 'Login failed'));
        return;
      }

      if (isSignup) {
        window.location.href = '/login';
      } else {
        onLoginSuccess?.(data.user);
        window.location.href = '/';
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md">
        <div className="bg-netflix-dark/90 rounded-lg p-12 shadow-xl">
          <h1 className="text-4xl font-bold text-netflix-red mb-8">
            NETFLIX
          </h1>
          <h2 className="text-3xl font-semibold mb-6">
            {isSignup ? 'Sign Up' : 'Sign In'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-netflix-gray rounded py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-netflix-red"
                  placeholder="Your name"
                  required={isSignup}
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-netflix-gray rounded py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-netflix-red"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm text-gray-400 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-netflix-gray rounded py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-netflix-red"
                placeholder="••••••••"
                required
                minLength={isSignup ? 6 : undefined}
              />
            </div>
            {error && (
              <p className="text-netflix-red text-sm">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-netflix-red hover:bg-red-600 py-3 rounded font-semibold transition disabled:opacity-50"
            >
              {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-gray-500 text-center">
            {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            <Link
              href={isSignup ? '/login' : '/signup'}
              className="text-white hover:underline"
            >
              {isSignup ? 'Sign In' : 'Sign Up'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
