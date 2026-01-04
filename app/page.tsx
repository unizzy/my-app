"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="text-gray-300 animate-pulse">
          Checking session...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      {!session ? (
        /* ---------- LOGIN CARD ---------- */
        <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-white mb-2">
            Welcome back
          </h1>
          <p className="text-gray-400 mb-8">
            Sign in to continue
          </p>

          <button
            onClick={() => signIn("google")}
            className="w-full flex items-center justify-center gap-3 rounded-lg bg-white text-gray-800 font-medium py-3 transition hover:bg-gray-100 active:scale-[0.98]"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <p className="text-xs text-gray-500 mt-6">
            Secure Google authentication
          </p>
        </div>
      ) : (
        /* ---------- LOGGED IN CARD ---------- */
        <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 text-center">
          {session.user?.image && (
            <img
              src={session.user.image}
              alt="Avatar"
              className="w-20 h-20 rounded-full mx-auto mb-4 ring-4 ring-white/20"
            />
          )}

          <h2 className="text-xl font-semibold text-white">
            {session.user?.name}
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            {session.user?.email}
          </p>

          <div className="flex flex-col gap-3">
            <button
              className="w-full rounded-lg bg-indigo-600 py-3 font-medium text-white transition hover:bg-indigo-500"
            >
              Go to Dashboard
            </button>

            <button
              onClick={() => signOut()}
              className="w-full rounded-lg border border-white/20 py-3 font-medium text-gray-300 transition hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
