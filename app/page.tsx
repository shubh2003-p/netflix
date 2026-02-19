'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './context/AuthContext';
import MovieDashboard from './components/MovieDashboard';

export default function HomePage() {
  const { user, isHydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && user === null) {
      router.replace('/login');
    }
  }, [user, isHydrated, router]);

  if (!isHydrated || user === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  return <MovieDashboard user={user} />;
}
