
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { useNavigate } from '@/lib/router';

import {
  PRODUCT_CATEGORIES,
  type Product,
  type PublicFarmer
} from '@/lib/types';

import {
  Search,
  MapPin,
  Phone,
  Mail,
  Package,
  LoaderCircle,
  UserRound,
  ShieldOff
} from 'lucide-react';

import { ProductImage } from '@/components/ProductImage';

// Kannada category translations
const KANNADA_CATEGORIES: Record<string, string> = {
  vegetables: 'ತರಕಾರಿಗಳು',
  fruits: 'ಹಣ್ಣುಗಳು',
  grains: 'ಧಾನ್ಯಗಳು',
  pulses: 'ಬೇಳೆಕಾಳುಗಳು',
  dairy: 'ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು',
  spices: 'ಮಸಾಲೆ ಪದಾರ್ಥಗಳು',
  flowers: 'ಹೂವುಗಳು',
  other: 'ಇತರೆ'
};

export function ProductsPage() {
  const { lang, t } = useApp();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);

  const [farmerMap, setFarmerMap] = useState<
    Record<string, PublicFarmer>
  >({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const [contactFarmer, setContactFarmer] =
    useState<PublicFarmer | null>(null);

  // Display category according to selected language
  const getCategoryName = (name: string): string => {
    if (lang === 'kn') {
      return KANNADA_CATEGORIES[
        name.trim().toLowerCase()
      ] || name;
    }

    return name;
  };

  // Fetch products and public farmer details
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(false);

      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (err || !data) {
        setError(true);
        setLoading(false);
        return;
      }

      setProducts(data);

      const farmerIds = [
        ...new Set(data.map((p) => p.farmer_id))
      ];

      if (farmerIds.length > 0) {
        const { data: farmers } = await supabase
          .from('public_farmer_profiles')
          .select('*')
          .in('id', farmerIds);

        if (farmers) {
          const map: Record<string, PublicFarmer> = {};

          farmers.forEach((f) => {
            map[f.id] = f;
          });

          setFarmerMap(map);
        }
      }

      setLoading(false);
    })();
  }, []);

  // Search and category filtering
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter((p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.location ?? '').toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q);

      const matchesCat =
        category === 'all' ||
        p.category === category;

      return matchesQ && matchesCat;
    });
  }, [products, search, category]);

  const inputCls =
    'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            {t('customer.title')}
          </h1>

          {!loading && (
            <p className="mt-1 text-sm text-gray-500">
              {filtered.length} {t('customer.results')}
            </p>
          )}

        </div>

        <div className="flex flex-col sm:flex-row gap-3 md:w-auto">

          <div className="relative sm:w-72">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('customer.search')}
              className={`${inputCls} pl-9`}
            />

          </div>

          <select
            key={lang}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputCls} sm:w-56`}
          >

            <option value="all">
              {t('customer.allCategories')}
            </option>

            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {getCategoryName(c)}
              </option>
            ))}

          </select>

        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-2 py-24 text-gray-500">

          <LoaderCircle
            size={20}
            className="animate-spin"
          />

          {t('common.loading')}

        </div>
      )}

      {error && (
        <div className="mt-8 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">

          {t('common.error')}

        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="mt-10 flex flex-col items-center text-center py-16 rounded-2xl border border-dashed border-gray-300 bg-gray-50">

          <Package
            size={36}
            className="text-gray-300"
          />

          <p className="mt-3 text-sm text-gray-500 max-w-sm">
            {t('customer.empty')}
          </p>

        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {filtered.map((p) => {
          const farmer = farmerMap[p.farmer_id];

          return (
            <div
              key={p.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/product/${p.id}`)}
              role="link"
              aria-label={p.name}
            >

              <div className="relative h-44 overflow-hidden bg-gray-100">

                <ProductImage
                  src={p.image_url}
                  alt={p.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <span
                  className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    p.is_available
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >

                  {p.is_available
                    ? t('customer.inStock')
                    : t('customer.outOfStock')}

                </span>

                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-gray-700">

                  {getCategoryName(p.category)}

                </span>

              </div>

              <div className="flex flex-1 flex-col p-4">

                <h3 className="font-semibold text-gray-900">
                  {p.name}
                </h3>

                {p.location && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">

                    <MapPin size={12} />

                    {p.location}

                  </p>
                )}

                {p.description && (
                  <p className="mt-2 text-xs text-gray-600 leading-relaxed line-clamp-2">

                    {p.description}

                  </p>
                )}

                <div className="mt-3 flex items-baseline gap-1">

                  <span className="text-xl font-bold text-green-700">
                    ₹{p.price_per_kg}
                  </span>

                  <span className="text-xs text-gray-500">
                    {t('customer.perKg')}
                  </span>

                </div>

                <p className="text-xs text-gray-500">

                  {p.quantity_kg} {lang === 'kn' ? 'ಕೆಜಿ' : 'kg'}

                  {' · '}

                  {farmer?.farm_name ||
                    farmer?.full_name ||
                    '—'}

                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();

                    if (farmer) {
                      setContactFarmer(farmer);
                    }
                  }}

                  disabled={!farmer}

                  title={
                    farmer
                      ? t('customer.contact')
                      : t('farmers.consentNote')
                  }

                  className={`mt-4 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    farmer
                      ? 'bg-green-600 text-white hover:bg-green-700 cursor-pointer'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >

                  {farmer ? (
                    <>
                      <Phone size={13} />
                      {t('customer.contact')}
                    </>
                  ) : (
                    <>
                      <ShieldOff size={13} />
                      {t('farmers.consentNote')}
                    </>
                  )}

                </button>

              </div>
            </div>
          );
        })}

      </div>

      {contactFarmer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setContactFarmer(null)}
        >

          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center gap-3 mb-4">

              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 text-green-700">

                <UserRound size={22} />

              </span>

              <div>

                <h3 className="font-bold text-gray-900">
                  {contactFarmer.full_name}
                </h3>

                {contactFarmer.farm_name && (
                  <p className="text-xs text-gray-500">
                    {contactFarmer.farm_name}
                  </p>
                )}

              </div>
            </div>

            <ul className="space-y-3 text-sm">

              <li className="flex items-center gap-3 text-gray-700">

                <Phone
                  size={16}
                  className="text-green-600"
                />

                {contactFarmer.phone || '—'}

              </li>

              <li className="flex items-center gap-3 text-gray-700">

                <Mail
                  size={16}
                  className="text-green-600"
                />

                {contactFarmer.email}

              </li>

              <li className="flex items-center gap-3 text-gray-700">

                <MapPin
                  size={16}
                  className="text-green-600"
                />

                {contactFarmer.location || '—'}

              </li>

            </ul>

            <button
              onClick={() => setContactFarmer(null)}
              className="mt-6 w-full rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition"
            >

              {t('common.close')}

            </button>

          </div>
        </div>
      )}

    </div>
  );
}
