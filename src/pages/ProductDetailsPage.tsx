import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { useNavigate } from '@/lib/router';
import type { Product, PublicFarmer } from '@/lib/types';
import { ProductImage } from '@/components/ProductImage';
import { MapPin, Phone, Mail, UserRound, ArrowLeft, ShieldOff, Package, LoaderCircle } from 'lucide-react';

export function ProductDetailsPage({ productId }: { productId: string }) {
  const { t } = useApp();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [farmer, setFarmer] = useState<PublicFarmer | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setNotFound(false);
      const { data, error } = await supabase.from('products').select('*').eq('id', productId).maybeSingle();
      if (error || !data) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setProduct(data);
      const { data: f } = await supabase.from('public_farmer_profiles').select('*').eq('id', data.farmer_id).maybeSingle();
      setFarmer(f ?? null);
      setLoading(false);
    })();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-32 text-gray-500">
        <LoaderCircle size={20} className="animate-spin" /> {t('common.loading')}
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 flex flex-col items-center text-center">
        <Package size={36} className="text-gray-300" />
        <p className="mt-3 text-sm text-gray-500">{t('customer.empty')}</p>
        <button onClick={() => navigate('/products')} className="mt-6 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition">
          {t('home.hero.cta')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate('/products')} className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-green-700 transition">
        <ArrowLeft size={16} /> {t('customer.title')}
      </button>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
          <ProductImage src={product.image_url} alt={product.name} className="h-72 w-full object-cover md:h-96" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">{product.category}</span>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${product.is_available ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
              {product.is_available ? t('customer.inStock') : t('customer.outOfStock')}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-gray-900">{product.name}</h1>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-green-700">₹{product.price_per_kg}</span>
            <span className="text-sm text-gray-500">{t('customer.perKg')}</span>
          </div>
          <p className="mt-1 text-sm text-gray-500">{product.quantity_kg} kg {t('farmer.quantity').toLowerCase()}</p>
          {product.location && <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-600"><MapPin size={15} className="text-green-600" /> {product.location}</p>}
          {product.description && <p className="mt-4 text-sm text-gray-700 leading-relaxed">{product.description}</p>}

          <div className="mt-8 rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><UserRound size={16} className="text-green-600" /> {t('customer.contact')}</h2>
            {farmer ? (
              <>
                <p className="mt-2 text-sm text-gray-700">{farmer.full_name}{farmer.farm_name ? ` · ${farmer.farm_name}` : ''}</p>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  {farmer.phone && <li className="flex items-center gap-2"><Phone size={14} className="text-green-600" /> {farmer.phone}</li>}
                  <li className="flex items-center gap-2 break-all"><Mail size={14} className="text-green-600" /> {farmer.email}</li>
                </ul>
              </>
            ) : (
              <p className="mt-2 flex items-center gap-2 text-xs text-gray-500"><ShieldOff size={14} /> {t('farmers.consentNote')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
