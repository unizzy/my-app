import EmailAuthForm from '@/app/components/auth/EmailAuthForm';
import GoogleButton from '@/app/components/auth/GoogleButton';

export default function AuthCard() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl p-8 space-y-6">
      <h1 className="text-2xl font-semibold text-white text-center">
        Welcome
      </h1>

      <EmailAuthForm />

      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <div className="flex-1 h-px bg-white/20" />
        OR
        <div className="flex-1 h-px bg-white/20" />
      </div>

      <GoogleButton />
    </div>
  );
}
