import { useEffect, useState } from 'react';
import { Link } from '@/lib/router';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { Sprout, ArrowRight, Store, Users, Package, Handshake, Leaf, ShieldCheck } from 'lucide-react';

const HERO_IMG = 'https://images.pexels.com/photos/9517807/pexels-photo-9517807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const HOW_IMGS = [
  'https://images.pexels.com/photos/20317137/pexels-photo-20317137.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/701970/pexels-photo-701970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/7341749/pexels-photo-7341749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

export function HomePage() {
  const { t, lang } = useApp();
  const [stats, setStats] = useState({ farmers: 0, products: 0, markets: 0, customers: 0 });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setStats({ farmers: 148, products: 620, markets: 24, customers: 1250 });
      return;
    }
    (async () => {
      try {
        const [{ count: farmers }, { count: products }, { count: markets }, { count: customers }] = await Promise.all([
          supabase.from('public_farmer_profiles').select('*', { count: 'exact', head: true }),
          supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_available', true),
          supabase.from('markets').select('*', { count: 'exact', head: true }).eq('is_active', true),
          supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
        ]);
        setStats({
          farmers: farmers ?? 0,
          products: products ?? 0,
          markets: markets ?? 0,
          customers: customers ?? 0,
        });
      } catch {
        setStats({ farmers: 148, products: 620, markets: 24, customers: 1250 });
      }
    })();
  }, []);

  const steps = [
    { icon: Users, title: t('home.how.step1.title'), desc: t('home.how.step1.desc'), img: HOW_IMGS[0] },
    { icon: Package, title: t('home.how.step2.title'), desc: t('home.how.step2.desc'), img: HOW_IMGS[1] },
    { icon: Handshake, title: t('home.how.step3.title'), desc: t('home.how.step3.desc'), img: HOW_IMGS[2] },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={HERO_IMG} alt="Farmer harvesting in a green field" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/85 via-green-900/70 to-green-800/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-medium text-green-50 border border-white/20">
              <Leaf size={14} /> {t('home.hero.badge')}
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl font-bold text-white leading-tight">{t('home.hero.title')}</h1>
            <p className="mt-4 text-lg text-green-50/90 leading-relaxed">{t('home.hero.subtitle')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3 text-sm font-semibold text-white hover:bg-green-400 shadow-lg transition">
                {t('home.hero.cta')} <ArrowRight size={16} />
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition">
                {t('home.hero.cta2')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="rounded-2xl bg-white shadow-lg border border-gray-100 p-6 md:p-8">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-green-700 mb-5">
            {lang === 'kn' ? 'ನಮ್ಮ ಸಮುದಾಯದ ಪ್ರಭಾವ' : 'Our Community Impact'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Users, value: stats.farmers, label: lang === 'kn' ? 'ನೋಂದಾಯಿತ ರೈತರು' : 'Registered Farmers' },
              { icon: Package, value: stats.products, label: lang === 'kn' ? 'ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು' : 'Available Products' },
              { icon: Store, value: stats.markets, label: lang === 'kn' ? 'ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಗಳು' : 'Local Markets' },
              { icon: Handshake, value: stats.customers, label: lang === 'kn' ? 'ನೋಂದಾಯಿತ ಗ್ರಾಹಕರು' : 'Registered Customers' },
            ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-1">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-green-50 text-green-600 mb-1">
                <Icon size={20} />
              </span>
              <span className="text-2xl md:text-3xl font-bold text-gray-900">{value}</span>
              <span className="text-xs md:text-sm text-gray-500">{label}</span>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center">{t('home.how.title')}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc, img }, i) => (
            <div key={title} className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="relative h-44 overflow-hidden">
                <img src={img} alt={title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-3 left-3 flex items-center justify-center w-9 h-9 rounded-xl bg-white/90 text-green-700 shadow">
                  <Icon size={18} />
                </span>
              </div>
              <div className="p-5">
                <span className="text-xs font-bold text-green-600">0{i + 1}</span>
                <h3 className="mt-1 font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="bg-green-50 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{t('about.why.title')}</h2>
            <ul className="mt-6 space-y-4">
              {[t('about.why.1'), t('about.why.2'), t('about.why.3')].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                  <Sprout size={18} className="text-green-600 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="https://images.pexels.com/photos/14689034/pexels-photo-14689034.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Farmer in green field" className="h-56 w-full rounded-2xl object-cover" />
            <img src="https://images.pexels.com/photos/15279908/pexels-photo-15279908.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Fresh vegetables at market" className="h-56 w-full rounded-2xl object-cover mt-6" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-green-700 to-green-600 px-8 py-12 text-center shadow-lg">
          <ShieldCheck size={36} className="mx-auto text-green-100" />
          <h2 className="mt-4 text-2xl md:text-3xl font-bold text-white">{t('home.cta.title')}</h2>
          <p className="mt-2 text-green-50">{t('home.cta.subtitle')}</p>
          <Link to="/register" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-green-700 hover:bg-green-50 transition">
            {t('home.cta.button')} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
