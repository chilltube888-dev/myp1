'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const isAuth = localStorage.getItem('isAuthenticated');
    if (isAuth === 'true') {
      router.push('/dashboard');
    } else {
      router.push('/auth');
    }
  }, [router]);

  return null;
}
