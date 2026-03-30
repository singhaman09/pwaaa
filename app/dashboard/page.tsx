'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/login');
    }
  }, []);

  return (
    <div className="flex h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">Welcome to Dashboard 🚀</h1>
    </div>
  );
}