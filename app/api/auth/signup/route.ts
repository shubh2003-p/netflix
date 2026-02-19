import { NextRequest, NextResponse } from 'next/server';
import { createUser } from '@/app/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name } = await request.json();
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, password, and name are required' },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }
    const user = await createUser(email, password, name);
    return NextResponse.json({
      success: true,
      user: { email: user.email, name: user.name },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Sign up failed';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
