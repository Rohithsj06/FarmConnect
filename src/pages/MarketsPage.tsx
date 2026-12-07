import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import type { Market, MarketPrice } from '@/lib/types';
import { Store, CalendarClock, MapPin, TrendingUp, LoaderCircle, PackageSearch } from 'lucide-react';

export function MarketsPage() {
  const { t, lang } = useApp();
  const [markets, setMarkets] = useState<Market[]>([]);
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [district, setDistrict] = useState('all');

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(false);
      const [mktRes, priceRes] = await Promise.all([
        supabase.from('markets').select('*').eq('is_active', true).order('name'),
        supabase.from('market_prices').select('*').order('price_date', { ascending: false }).order('commodity'),
      ]);
      if (mktRes.error || priceRes.error || !mktRes.data || !priceRes.data) {
        setError(true);
      } else {
        setMarkets(mktRes.data);
        setPrices(priceRes.data);
      }
      setLoading(false);
    })();
  }, []);

  const districts = useMemo(() => [...new Set(markets.map((m) => m.district).filter(Boolean))] as string[], [markets]);
  const filteredMarkets = district === 'all' ? markets : markets.filter((m) => m.district === district);

  const inputCls = 'rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900">{t('markets.title')}</h1>
      <p className="mt-1 text-sm text-gray-500">{t('markets.subtitle')}</p>

      {loading && (
        <div className="flex items-center justify-center gap-2 py-24 text-gray-500">
          <LoaderCircle size={20} className="animate-spin" /> {t('common.loading')}
        </div>
      )}
      {error && <div className="mt-8 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{t('common.error')}</div>}

      {!loading && !error && (
        <>
          {/* Markets */}
          <div className="mt-8">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2"><Store size={20} className="text-green-600" /> {t('nav.markets')}</h2>
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className={inputCls}>
                <option value="all">{t('markets.all')}</option>
                {districts.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {filteredMarkets.length === 0 && <p className="mt-6 text-sm text-gray-500">{t('markets.empty')}</p>}

            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredMarkets.map((m) => (
                <div key={m.id} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-5 hover:shadow-md transition">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900">{m.name}</h3>
                    {m.district && <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">{m.district}</span>}
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500"><MapPin size={12} /> {m.location}</p>
                  {m.schedule_text && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500"><CalendarClock size={12} /> {m.schedule_text}</p>
                  )}
                  {m.description && <p className="mt-3 text-sm text-gray-600 leading-relaxed">{m.description}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Prices */}
          <div className="mt-14">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2"><TrendingUp size={20} className="text-green-600" /> {t('markets.prices.title')}</h2>
            {prices.length === 0 ? (
              <div className="mt-6 flex flex-col items-center py-14 rounded-2xl border border-dashed border-gray-300 bg-gray-50">
                <PackageSearch size={34} className="text-gray-300" />
                <p className="mt-3 text-sm text-gray-500">{t('markets.empty')}</p>
              </div>
            ) : (
              <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-100 shadow-sm bg-white">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-green-50">
                    <tr>
                      {[t('markets.prices.commodity'), t('markets.prices.min'), t('markets.prices.max'), t('markets.prices.avg'), t('markets.prices.market'), t('markets.prices.date')].map((h) => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-green-800">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {prices.map((p) => (
                      <tr key={p.id} className="hover:bg-green-50/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-gray-900">{p.commodity}</td>
                        <td className="px-4 py-3 text-gray-600">₹{p.min_price ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-600">₹{p.max_price ?? '—'}</td>
                        <td className="px-4 py-3 font-semibold text-green-700">₹{p.avg_price ?? '—'} <span className="text-xs font-normal text-gray-400">{p.unit}</span></td>
                        <td className="px-4 py-3 text-gray-600">{p.market_name ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-500">{new Date(p.price_date).toLocaleDateString(lang === 'kn' ? 'kn-IN' : 'en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
