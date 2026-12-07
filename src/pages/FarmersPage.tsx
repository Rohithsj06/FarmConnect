import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import type { PublicFarmer } from '@/lib/types';
import { LoaderCircle, Phone, Mail, MapPin, Tractor, ShieldCheck } from 'lucide-react';

export function FarmersPage() {
  const { t } = useApp();
  const [farmers, setFarmers] = useState<PublicFarmer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(false);
      const { data, error: err } = await supabase.from('public_farmer_profiles').select('*').order('full_name');
      if (err || !data) setError(true);
      else setFarmers(data);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900">{t('farmers.title')}</h1>
      <p className="mt-1 text-sm text-gray-500 max-w-2xl">{t('farmers.subtitle')}</p>

      <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-50 border border-green-100 px-4 py-2.5 text-xs text-green-800">
        <ShieldCheck size={15} className="shrink-0" /> {t('farmers.consentNote')}
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-2 py-24 text-gray-500">
          <LoaderCircle size={20} className="animate-spin" /> {t('common.loading')}
        </div>
      )}
      {error && <div className="mt-8 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{t('common.error')}</div>}

      {!loading && !error && farmers.length === 0 && (
        <div className="mt-10 flex flex-col items-center text-center py-16 rounded-2xl border border-dashed border-gray-300 bg-gray-50">
          <Tractor size={36} className="text-gray-300" />
          <p className="mt-3 text-sm text-gray-500">{t('farmers.empty')}</p>
        </div>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {farmers.map((f) => (
          <div key={f.id} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-700 font-bold text-lg">
                {f.full_name.charAt(0).toUpperCase()}
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">{f.full_name}</h3>
                {f.farm_name && <p className="text-xs text-green-700 font-medium">{f.farm_name}</p>}
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {f.location && <li className="flex items-center gap-2"><MapPin size={14} className="text-green-600" /> {f.location}</li>}
              {f.phone && <li className="flex items-center gap-2"><Phone size={14} className="text-green-600" /> {f.phone}</li>}
              <li className="flex items-center gap-2 break-all"><Mail size={14} className="text-green-600" /> {f.email}</li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
