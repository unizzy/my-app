'use client';

import { signIn } from 'next-auth/react';

export default function GoogleButton() {
  return (
    <button
      onClick={() => signIn('google')}
      className="w-full flex items-center justify-center gap-3 rounded-lg bg-white text-gray-800 py-2 font-medium hover:bg-gray-100"
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        className="w-5 h-5"
      />
      Continue with Google
    </button>
  );
}
