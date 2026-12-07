
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { Sprout, LoaderCircle, Eye, EyeOff } from 'lucide-react';

export function LoginPage() {
  const { t } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const { error: err } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setBusy(false);

    if (err) {
      setError(t('auth.signInError'));
      return;
    }

    navigate('/');
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-green-50 to-white">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

          <div className="flex flex-col items-center text-center mb-6">
            <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-green-600 text-white mb-3">
              <Sprout size={24} />
            </span>

            <h1 className="text-2xl font-bold text-gray-900">
              {t('auth.login.title')}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {t('auth.login.subtitle')}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email Address */}

            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                {t('auth.email')}
              </label>

              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                placeholder="you@example.com"
                autoComplete="username"
              />
            </div>

            {/* Password with Show/Hide Eye Icon */}

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                {t('auth.password')}
              </label>

              <div className="relative">

                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-12`}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-green-600 transition"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>
            </div>

            {/* Login Button */}

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition"
            >
              {busy && (
                <LoaderCircle size={16} className="animate-spin" />
              )}

              {t('auth.login.btn')}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            {t('auth.noAccount')}{' '}

            <Link
              to="/register"
              className="font-semibold text-green-700 hover:text-green-800"
            >
              {t('nav.register')}
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
