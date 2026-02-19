'use client';

import AuthForm from '@/app/components/AuthForm';
import { useAuth } from '@/app/context/AuthContext';

export default function LoginPage() {
  const { setUser } = useAuth();
  return <AuthForm mode="login" onLoginSuccess={setUser} />;
}
