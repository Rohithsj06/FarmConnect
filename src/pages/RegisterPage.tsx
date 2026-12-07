
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { Sprout, LoaderCircle, Tractor, User, Eye, EyeOff } from 'lucide-react';

export function RegisterPage() {
  const { t } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState<'farmer' | 'customer'>('customer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [farmName, setFarmName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const { error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
          phone,
          location,
          farm_name: role === 'farmer' ? farmName : '',
        },
      },
    });

    setBusy(false);

    if (err) {
      setError(t('auth.signUpError'));
      return;
    }

    navigate('/');
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';

  const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5';

  const roleCard = (
    value: 'farmer' | 'customer',
    icon: typeof Tractor,
    label: string
  ) => {
    const Icon = icon;
    const active = role === value;

    return (
      <button
        type="button"
        onClick={() => setRole(value)}
        className={`flex flex-1 flex-col items-center gap-1.5 rounded-xl border-2 px-4 py-4 text-sm font-medium transition ${
          active
            ? 'border-green-600 bg-green-50 text-green-800'
            : 'border-gray-200 text-gray-500 hover:border-gray-300'
        }`}
      >
        <Icon
          size={22}
          className={active ? 'text-green-600' : 'text-gray-400'}
        />
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-green-50 to-white">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

          <div className="flex flex-col items-center text-center mb-6">
            <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-green-600 text-white mb-3">
              <Sprout size={24} />
            </span>

            <h1 className="text-2xl font-bold text-gray-900">
              {t('auth.register.title')}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {t('auth.register.subtitle')}
            </p>
          </div>

          <div className="mb-5">
            <label className={labelCls}>
              {t('auth.role')}
            </label>

            <div className="flex gap-3">
              {roleCard('farmer', Tractor, t('auth.role.farmer'))}
              {roleCard('customer', User, t('auth.role.customer'))}
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className={labelCls}>
                {t('auth.fullName')}
              </label>

              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className={labelCls}>
                  {t('auth.phone')}
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputCls}
                  placeholder="+91 ..."
                />
              </div>

              <div>
                <label className={labelCls}>
                  {t('auth.location')}
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputCls}
                />
              </div>

            </div>

            {role === 'farmer' && (
              <div>
                <label className={labelCls}>
                  {t('auth.farmName')}
                </label>

                <input
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  className={inputCls}
                />
              </div>
            )}

            <div>
              <label className={labelCls}>
                {t('auth.email')}
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                placeholder="you@example.com"
              />
            </div>

            {/* Password with Show/Hide Eye Icon */}

            <div>
              <label className={labelCls} htmlFor="register-password">
                {t('auth.password')}
              </label>

              <div className="relative">

                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-12`}
                  placeholder="••••••••"
                  autoComplete="new-password"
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

            <p className="text-xs text-gray-500">
              {t('auth.farmerNote')}
            </p>

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition"
            >
              {busy && (
                <LoaderCircle size={16} className="animate-spin" />
              )}

              {t('auth.register.btn')}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            {t('auth.haveAccount')}{' '}

            <Link
              to="/login"
              className="font-semibold text-green-700 hover:text-green-800"
            >
              {t('nav.login')}
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
