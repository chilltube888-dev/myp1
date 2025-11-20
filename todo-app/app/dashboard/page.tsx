'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ExcelUpload from '@/components/ExcelUpload';
import GenerateNumber from '@/components/GenerateNumber';

export default function DashboardPage() {
  const [username, setUsername] = useState('');
  const [excelUploaded, setExcelUploaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    // Check authentication
    const isAuth = localStorage.getItem('isAuthenticated');
    const savedUsername = localStorage.getItem('username');
    
    if (isAuth !== 'true' || !savedUsername) {
      router.push('/auth');
    } else {
      setUsername(savedUsername);
      // Check if excel was previously uploaded
      const excelStatus = localStorage.getItem('excelUploaded');
      if (excelStatus === 'true') {
        setExcelUploaded(true);
      }
    }
  }, [router]);

  const handleExcelUploaded = () => {
    setExcelUploaded(true);
    localStorage.setItem('excelUploaded', 'true');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    localStorage.removeItem('excelUploaded');
    router.push('/auth');
  };

  if (!mounted || !username) {
    return null;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl dark:bg-blue-800/20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-800/20 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-200/50 bg-white/80 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            Welcome <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">{username}</span>
          </h1>
          <button
            onClick={handleLogout}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-4xl px-6 py-12">
        <div
          className={`transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {!excelUploaded ? (
            <ExcelUpload onUploadSuccess={handleExcelUploaded} />
          ) : (
            <GenerateNumber />
          )}
        </div>
      </main>
    </div>
  );
}

