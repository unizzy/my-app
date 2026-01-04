'use client';

import { signOut } from 'next-auth/react';

export default function DashboardCard({ user }: any) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl p-8 text-center space-y-4">
      <img
        src={user.image || '/avatar.png'}
        className="w-20 h-20 rounded-full mx-auto"
      />

      <h2 className="text-xl text-white">{user.name}</h2>
      <p className="text-gray-400 text-sm">{user.email}</p>

      <button className="w-full bg-indigo-600 py-2 rounded-lg text-white">
        Go to Dashboard
      </button>

      <button
        onClick={() => signOut()}
        className="w-full border border-white/20 py-2 rounded-lg text-gray-300"
      >
        Sign out
      </button>
    </div>
  );
}
