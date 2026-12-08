import { useState } from 'react';
import { Link, useNavigate } from '@/lib/router';
import {
  Sprout,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Shield,
  Languages,
  Home,
  ShoppingBasket,
  TrendingUp,
  Users,
  CloudSun,
  Landmark,
  CalendarDays,
  MapPin,
  Heart,
  Info,
  Phone,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { useAuth } from '@/lib/AuthContext';

export function Navbar() {
  const { t, lang, setLang } = useApp();
  const { profile, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut();
    setOpen(false);
    navigate('/');
  }

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/products', label: t('nav.products'), icon: ShoppingBasket },
    { to: '/market-prices', label: t('nav.marketPrices'), icon: TrendingUp },
    { to: '/farmers', label: t('nav.farmers'), icon: Users },
    { to: '/weather', label: t('nav.weather'), icon: CloudSun },
    { to: '/govt-schemes', label: t('nav.govtSchemes'), icon: Landmark },
    { to: '/crop-calendar', label: t('nav.cropCalendar'), icon: CalendarDays },
    { to: '/markets', label: t('nav.markets'), icon: MapPin },
    { to: '/favourites', label: t('nav.favourites'), icon: Heart },
    { to: '/about', label: t('nav.about'), icon: Info },
    { to: '/contact', label: t('nav.contact'), icon: Phone },
    { to: '/help', label: t('nav.help'), icon: HelpCircle },
  ];

  const authArea = profile ? (
    <div className="flex items-center gap-2">
      {profile.role === 'admin' ? (
        <Link
          to="/admin"
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors"
          onClick={() => setOpen(false)}
        >
          <Shield size={16} /> {t('nav.admin')}
        </Link>
      ) : (
        <Link
          to="/dashboard"
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 transition-colors"
          onClick={() => setOpen(false)}
        >
          <LayoutDashboard size={16} /> {t('nav.dashboard')}
        </Link>
      )}
      <button
        onClick={handleLogout}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
      >
        <LogOut size={16} /> {t('nav.logout')}
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <Link
        to="/login"
        className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 transition-colors"
        onClick={() => setOpen(false)}
      >
        {t('nav.login')}
      </Link>
      <Link
        to="/register"
        className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-sm transition-colors"
        onClick={() => setOpen(false)}
      >
        {t('nav.register')}
      </Link>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-600 text-white shadow-sm">
              <Sprout size={20} />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-gray-900">FarmConnect</span>
              <span className="block text-[10px] uppercase tracking-wide text-gray-500">{t('brand.tagline')}</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 border border-gray-200 transition-colors"
              aria-label="Switch language"
            >
              <Languages size={16} />
              {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>
            <div className="hidden md:flex items-center">{authArea}</div>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 border border-gray-200 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
              <span className="hidden sm:inline">{lang === 'kn' ? 'ಮೆನು' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white shadow-lg">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {navItems.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors group"
                >
                  <Icon size={22} className="text-green-600 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-center">{label}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 md:hidden">
              <button
                onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 border border-gray-200"
              >
                <Languages size={16} /> {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
              </button>
              {authArea}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
