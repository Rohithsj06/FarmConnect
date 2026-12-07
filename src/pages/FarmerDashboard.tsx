import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { useAuth } from '@/lib/AuthContext';
import { PRODUCT_CATEGORIES, type Product } from '@/lib/types';
import { ProductImagePicker } from '@/components/ProductImagePicker';
import { ProductImage } from '@/components/ProductImage';
import { Plus, Pencil, Trash2, X, Package, LoaderCircle, Save, Sprout, LogIn } from 'lucide-react';

interface ProductForm {
  id?: string;
  name: string;
  category: string;
  description: string;
  image_url: string;
  price_per_kg: string;
  quantity_kg: string;
  location: string;
  is_available: boolean;
}

const EMPTY_FORM: ProductForm = {
  name: '',
  category: 'Vegetables',
  description: '',
  image_url: '',
  price_per_kg: '',
  quantity_kg: '',
  location: '',
  is_available: true,
};

export function FarmerDashboard() {
  const { t } = useApp();
  const { profile, refreshProfile } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [location, setLocation] = useState(profile?.location ?? '');
  const [farmName, setFarmName] = useState(profile?.farm_name ?? '');
  const [showContact, setShowContact] = useState(profile?.show_contact ?? false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  async function loadProducts() {
    if (!profile) return;
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('farmer_id', profile.id)
      .order('created_at', { ascending: false });
    setProducts(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
    if (profile) {
      setPhone(profile.phone ?? '');
      setLocation(profile.location ?? '');
      setFarmName(profile.farm_name ?? '');
      setShowContact(profile.show_contact);
    }
  }, [profile?.id]);

  function openAdd() {
    setForm(EMPTY_FORM);
    setFormError(null);
    setShowForm(true);
  }

  function openEdit(p: Product) {
    setForm({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description ?? '',
      image_url: p.image_url ?? '',
      price_per_kg: String(p.price_per_kg),
      quantity_kg: String(p.quantity_kg),
      location: p.location ?? '',
      is_available: p.is_available,
    });
    setFormError(null);
    setShowForm(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setFormError(null);
    const payload = {
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim() || null,
      image_url: form.image_url.trim() || null,
      price_per_kg: Number(form.price_per_kg),
      quantity_kg: Number(form.quantity_kg),
      location: form.location.trim() || null,
      is_available: form.is_available,
      farmer_id: profile.id,
    };
    const { error: err } = form.id
      ? await supabase.from('products').update(payload).eq('id', form.id)
      : await supabase.from('products').insert(payload);
    setSaving(false);
    if (err) {
      setFormError(t('common.error'));
      return;
    }
    setShowForm(false);
    loadProducts();
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t('farmer.confirmDelete'))) return;
    await supabase.from('products').delete().eq('id', id);
    loadProducts();
  }

  async function saveProfile() {
    if (!profile) return;
    setSavingProfile(true);
    setProfileSaved(false);
    await supabase
      .from('profiles')
      .update({ phone: phone.trim() || null, location: location.trim() || null, farm_name: farmName.trim() || null, show_contact: showContact })
      .eq('id', profile.id);
    await refreshProfile();
    setSavingProfile(false);
    setProfileSaved(true);
  }

  if (!profile) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center text-center">
        <LogIn size={36} className="text-gray-300" />
        <p className="mt-3 text-sm text-gray-500">{t('nav.login')} — {t('farmer.title')}</p>
      </div>
    );
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';
  const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('farmer.title')}</h1>
          <p className="mt-1 text-sm text-gray-500">{t('farmer.welcome')}, {profile.full_name}</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 shadow-sm transition">
          <Plus size={16} /> {t('farmer.addProduct')}
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Products list */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2"><Package size={20} className="text-green-600" /> {t('farmer.myProducts')}</h2>

          {loading && (
            <div className="flex items-center justify-center gap-2 py-20 text-gray-500">
              <LoaderCircle size={20} className="animate-spin" /> {t('common.loading')}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="mt-5 flex flex-col items-center text-center py-14 rounded-2xl border border-dashed border-gray-300 bg-gray-50">
              <Sprout size={34} className="text-gray-300" />
              <p className="mt-3 text-sm text-gray-500 max-w-xs">{t('farmer.empty')}</p>
            </div>
          )}

          <div className="mt-5 space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-white border border-gray-100 shadow-sm p-4 hover:shadow-md transition">
                <ProductImage
                  src={p.image_url}
                  alt={p.name}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover bg-gray-100"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900 truncate">{p.name}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${p.is_available ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                      {p.is_available ? t('customer.inStock') : t('customer.outOfStock')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">{p.category} · ₹{p.price_per_kg}{t('customer.perKg')} · {p.quantity_kg} kg · {p.location || '—'}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => openEdit(p)} className="rounded-lg p-2 text-gray-500 hover:bg-green-50 hover:text-green-700 transition" title={t('farmer.edit')}>
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 transition" title={t('farmer.delete')}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile / consent */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold text-gray-900">{t('farmer.profile')}</h2>
          <div className="mt-5 rounded-2xl bg-white border border-gray-100 shadow-sm p-6 space-y-4">
            <div>
              <label className={labelCls}>{t('auth.farmName')}</label>
              <input type="text" value={farmName} onChange={(e) => setFarmName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>{t('auth.phone')}</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>{t('auth.location')}</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className={inputCls} />
            </div>
            <label className="flex items-start gap-3 rounded-xl bg-green-50 border border-green-100 p-3.5 cursor-pointer">
              <input type="checkbox" checked={showContact} onChange={(e) => setShowContact(e.target.checked)} className="mt-0.5 h-4 w-4 accent-green-600" />
              <span>
                <span className="block text-xs font-medium text-gray-800">{t('farmer.consent')}</span>
                <span className="mt-0.5 block text-[11px] text-gray-500">{t('farmer.consentHelp')}</span>
              </span>
            </label>
            {profileSaved && <p className="text-xs font-medium text-green-700">{t('farmer.profileSaved')}</p>}
            <button onClick={saveProfile} disabled={savingProfile} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition">
              {savingProfile ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />} {t('common.save')}
            </button>
            <p className="text-[11px] text-gray-400">{t('farmer.inquiries')}</p>
          </div>
        </div>
      </div>

      {/* Add/Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900">{form.id ? t('farmer.editProduct') : t('farmer.addProduct')}</h3>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 transition"><X size={18} /></button>
            </div>
            {formError && <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{formError}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={labelCls}>{t('farmer.productName')}</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t('farmer.category')}</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
                    {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>{t('farmer.location')}</label>
                  <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputCls} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{t('farmer.pricePerKg')}</label>
                  <input type="number" required min="0" step="0.01" value={form.price_per_kg} onChange={(e) => setForm({ ...form, price_per_kg: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>{t('farmer.quantity')}</label>
                  <input type="number" required min="0" step="0.1" value={form.quantity_kg} onChange={(e) => setForm({ ...form, quantity_kg: e.target.value })} className={inputCls} />
                </div>
              </div>
              <ProductImagePicker
                farmerId={profile.id}
                imageUrl={form.image_url}
                onChange={(url) => setForm({ ...form, image_url: url })}
                inputCls={inputCls}
                labelCls={labelCls}
                urlLabel={t('farmer.imageUrl')}
              />
              <div>
                <label className={labelCls}>{t('farmer.description')}</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} />
              </div>
              <label className="flex items-center gap-2.5 text-sm text-gray-700">
                <input type="checkbox" checked={form.is_available} onChange={(e) => setForm({ ...form, is_available: e.target.checked })} className="h-4 w-4 accent-green-600" />
                {t('farmer.available')}
              </label>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition">{t('farmer.cancel')}</button>
                <button type="submit" disabled={saving} className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition">
                  {saving && <LoaderCircle size={16} className="animate-spin" />} {t('farmer.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
