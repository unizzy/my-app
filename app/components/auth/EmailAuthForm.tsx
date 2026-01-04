'use client';

import { useState } from 'react';
import Input from '@/app/components/ui/Input';

export default function EmailAuthForm() {
  const [isSignup, setIsSignup] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  function updateField(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const endpoint = isSignup
        ? '/api/users'
        : '/api/auth/login';

      const payload = isSignup
        ? {
            name: form.name,
            email: form.email,
            password: form.password,
          }
        : {
            email: form.email,
            password: form.password,
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        setError(data.error || 'Something went wrong');
        return;
      }

      setSuccess(
        isSignup
          ? 'Account created successfully!'
          : 'Signed in successfully'
      );

      if (isSignup) {
        setForm({ name: '', email: '', password: '' });
      }

      // 🔜 later: redirect or set auth state
      // router.push('/dashboard');

    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {isSignup && (
        <Input
          name="name"
          label="Name"
          value={form.name}
          onChange={updateField}
          required
        />
      )}

      <Input
        name="email"
        label="Email"
        type="email"
        value={form.email}
        onChange={updateField}
        required
      />

      <Input
        name="password"
        label="Password"
        type="password"
        value={form.password}
        onChange={updateField}
        required
      />

      {/* 🔴 Error */}
      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* 🟢 Success */}
      {success && (
        <div className="rounded-lg bg-green-500/10 border border-green-500/30 px-3 py-2 text-sm text-green-400">
          {success}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-indigo-600 py-2 text-white hover:bg-indigo-500 disabled:opacity-60"
      >
        {loading
          ? 'Please wait...'
          : isSignup
          ? 'Create account'
          : 'Sign in'}
      </button>

      <button
        type="button"
        onClick={() => {
          setIsSignup(prev => !prev);
          setError(null);
          setSuccess(null);
        }}
        className="w-full text-sm text-gray-400 hover:text-white transition"
      >
        {isSignup
          ? 'Already have an account? Sign in'
          : 'No account? Sign up'}
      </button>
    </form>
  );
}
