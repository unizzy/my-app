'use client';

import { useSession } from 'next-auth/react';
import AuthCard from '@/app/components/auth/AuthCard';
import DashboardCard from '@/app/components/dashboard/DashboardCard';

export default function Home() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      {!session ? (
        <AuthCard />
      ) : (
        <DashboardCard user={session.user} />
      )}
    </div>
  );
}
