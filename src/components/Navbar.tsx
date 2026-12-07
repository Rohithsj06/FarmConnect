import { useState } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { Sprout, Menu, X, LogOut, LayoutDashboard, Shield, Languages } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { useAuth } from '@/lib/AuthContext';

export function Navbar() {
  const { t, lang, setLang } = useApp();
  const { profile, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navLink = 'px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 transition-colors';

  async function handleLogout() {
    await signOut();
    setOpen(false);
    navigate('/');
  }

  const links = (
    <>
      <Link to="/" className={navLink} onClick={() => setOpen(false)}>{t('nav.home')}</Link>
      <Link to="/products" className={navLink} onClick={() => setOpen(false)}>{t('nav.products')}</Link>
      <Link to="/markets" className={navLink} onClick={() => setOpen(false)}>{t('nav.markets')}</Link>
      <Link to="/farmers" className={navLink} onClick={() => setOpen(false)}>{t('nav.farmers')}</Link>
      <Link to="/about" className={navLink} onClick={() => setOpen(false)}>{t('nav.about')}</Link>
      <Link to="/contact" className={navLink} onClick={() => setOpen(false)}>{t('nav.contact')}</Link>
      <Link to="/help" className={navLink} onClick={() => setOpen(false)}>{t('nav.help')}</Link>
    </>
  );

  const authArea = profile ? (
    <div className="flex items-center gap-2">
      {profile.role === 'admin' ? (
        <Link to="/admin" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors" onClick={() => setOpen(false)}>
          <Shield size={16} /> {t('nav.admin')}
        </Link>
      ) : (
        <Link to="/dashboard" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 transition-colors" onClick={() => setOpen(false)}>
          <LayoutDashboard size={16} /> {t('nav.dashboard')}
        </Link>
      )}
      <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
        <LogOut size={16} /> {t('nav.logout')}
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <Link to="/login" className={navLink} onClick={() => setOpen(false)}>{t('nav.login')}</Link>
      <Link to="/register" className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-sm transition-colors" onClick={() => setOpen(false)}>
        {t('nav.register')}
      </Link>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-600 text-white">
              <Sprout size={20} />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-gray-900">FarmConnect</span>
              <span className="block text-[10px] uppercase tracking-wide text-gray-500">{t('brand.tagline')}</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">{links}</nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 border border-gray-200 transition-colors"
              aria-label="Switch language"
            >
              <Languages size={16} />
              {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>
            {authArea}
          </div>

          <button className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-1">
          {links}
          <button
            onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 flex items-center gap-2"
          >
            <Languages size={16} /> {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
          </button>
          <div className="pt-2 border-t border-gray-100">{profile ? (
            <div className="flex flex-col gap-1">
              {authArea}
            </div>
          ) : authArea}
          </div>
        </div>
      )}
    </header>
  );
}
