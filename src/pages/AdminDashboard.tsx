import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { useAuth } from '@/lib/AuthContext';
import type { ContactMessage, Market, MarketPrice, Product, Profile } from '@/lib/types';
import { Shield, LoaderCircle, Trash2, X, Plus, Power, Mail, MailOpen } from 'lucide-react';
import { ProductImage } from '@/components/ProductImage';

type Tab = 'farmers' | 'customers' | 'products' | 'markets' | 'prices' | 'messages';

interface MarketForm { name: string; location: string; district: string; schedule_text: string; description: string; }
interface PriceForm { commodity: string; min_price: string; max_price: string; avg_price: string; market_name: string; }

const EMPTY_MARKET: MarketForm = { name: '', location: '', district: '', schedule_text: '', description: '' };
const EMPTY_PRICE: PriceForm = { commodity: '', min_price: '', max_price: '', avg_price: '', market_name: '' };

export function AdminDashboard() {
  const { t } = useApp();
  const { profile } = useAuth();
  const [tab, setTab] = useState<Tab>('farmers');
  const [farmers, setFarmers] = useState<Profile[]>([]);
  const [customers, setCustomers] = useState<Profile[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [markets, setMarkets] = useState<Market[]>([]);
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [showMarketForm, setShowMarketForm] = useState(false);
  const [marketForm, setMarketForm] = useState<MarketForm>(EMPTY_MARKET);
  const [showPriceForm, setShowPriceForm] = useState(false);
  const [priceForm, setPriceForm] = useState<PriceForm>(EMPTY_PRICE);
  const [saving, setSaving] = useState(false);

  async function loadAll() {
    setLoading(true);
    setForbidden(false);
    const [f, c, p, m, pr, msg] = await Promise.all([
      supabase.from('profiles').select('*').eq('role', 'farmer').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').eq('role', 'customer').order('created_at', { ascending: false }),
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('markets').select('*').order('name'),
      supabase.from('market_prices').select('*').order('price_date', { ascending: false }).order('commodity'),
      supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
    ]);
    if (f.error || c.error) setForbidden(true);
    setFarmers(f.data ?? []);
    setCustomers(c.data ?? []);
    setProducts(p.data ?? []);
    setMarkets(m.data ?? []);
    setPrices(pr.data ?? []);
    setMessages(msg.data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    if (profile?.role === 'admin') loadAll();
    else setLoading(false);
  }, [profile?.role]);

  async function toggleActive(p: Profile) {
    // Admin-only write path; enforced again server-side by the security definer function.
    const { error } = await supabase.rpc('admin_set_active', { p_user_id: p.id, p_active: !p.is_active });
    if (!error) loadAll();
  }

  async function deleteProduct(id: string) {
    if (!window.confirm(t('farmer.confirmDelete'))) return;
    await supabase.from('products').delete().eq('id', id);
    loadAll();
  }

  async function deleteMarket(id: string) {
    if (!window.confirm(t('farmer.confirmDelete'))) return;
    await supabase.from('markets').delete().eq('id', id);
    loadAll();
  }

  async function deletePrice(id: string) {
    if (!window.confirm(t('farmer.confirmDelete'))) return;
    await supabase.from('market_prices').delete().eq('id', id);
    loadAll();
  }

  async function toggleRead(msg: ContactMessage) {
    await supabase.from('contact_messages').update({ is_read: !msg.is_read }).eq('id', msg.id);
    loadAll();
  }

  async function deleteMessage(id: string) {
    if (!window.confirm(t('farmer.confirmDelete'))) return;
    await supabase.from('contact_messages').delete().eq('id', id);
    loadAll();
  }

  async function submitMarket(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await supabase.from('markets').insert({
      name: marketForm.name.trim(),
      location: marketForm.location.trim(),
      district: marketForm.district.trim() || null,
      schedule_text: marketForm.schedule_text.trim() || null,
      description: marketForm.description.trim() || null,
    });
    setSaving(false);
    setShowMarketForm(false);
    setMarketForm(EMPTY_MARKET);
    loadAll();
  }

  async function submitPrice(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await supabase.from('market_prices').insert({
      commodity: priceForm.commodity.trim(),
      min_price: priceForm.min_price ? Number(priceForm.min_price) : null,
      max_price: priceForm.max_price ? Number(priceForm.max_price) : null,
      avg_price: priceForm.avg_price ? Number(priceForm.avg_price) : null,
      market_name: priceForm.market_name.trim() || null,
      price_date: new Date().toISOString().slice(0, 10),
    });
    setSaving(false);
    setShowPriceForm(false);
    setPriceForm(EMPTY_PRICE);
    loadAll();
  }

  if (profile && profile.role !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center text-center">
        <Shield size={36} className="text-gray-300" />
        <p className="mt-3 text-sm text-gray-500">Administrator access only.</p>
      </div>
    );
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';
  const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5';
  const tabCls = (active: boolean) =>
    `px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${active ? 'bg-green-600 text-white shadow-sm' : 'text-gray-600 hover:bg-green-50 hover:text-green-700'}`;
  const badge = (active: boolean) =>
    `rounded-full px-2.5 py-1 text-[10px] font-semibold ${active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`;

  const profileTable = (rows: Profile[], emptyMsg: string) => (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-100 shadow-sm bg-white">
      {rows.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-gray-500">{emptyMsg}</p>
      ) : (
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-green-50">
            <tr>
              {[t('admin.name'), t('admin.email'), t('admin.phone'), t('admin.locationCol'), t('admin.actions')].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-green-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-green-50/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{r.full_name}{r.farm_name ? ` · ${r.farm_name}` : ''}</td>
                <td className="px-4 py-3 text-gray-600">{r.email}</td>
                <td className="px-4 py-3 text-gray-600">{r.phone || '—'}</td>
                <td className="px-4 py-3 text-gray-600">{r.location || '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className={badge(r.is_active)}>{r.is_active ? t('admin.active') : t('admin.suspended')}</span>
                    <button
                      onClick={() => toggleActive(r)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 transition"
                    >
                      <Power size={13} /> {r.is_active ? t('admin.suspend') : t('admin.activate')}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2"><Shield size={26} className="text-green-600" /> {t('admin.title')}</h1>

      {forbidden && <div className="mt-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{t('common.error')}</div>}
      {loading && (
        <div className="flex items-center justify-center gap-2 py-24 text-gray-500">
          <LoaderCircle size={20} className="animate-spin" /> {t('common.loading')}
        </div>
      )}

      {!loading && (
        <>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
            {([
              ['farmers', `${t('admin.tab.farmers')} (${farmers.length})`],
              ['customers', `${t('admin.tab.customers')} (${customers.length})`],
              ['products', `${t('admin.tab.products')} (${products.length})`],
              ['markets', `${t('admin.tab.markets')} (${markets.length})`],
              ['prices', `${t('admin.tab.prices')} (${prices.length})`],
              ['messages', `${t('admin.tab.messages')} (${messages.filter((m) => !m.is_read).length})`],
            ] as [Tab, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} className={tabCls(tab === key)}>{label}</button>
            ))}
          </div>

          {tab === 'farmers' && profileTable(farmers, t('admin.farmers.empty'))}
          {tab === 'customers' && profileTable(customers, t('admin.customers.empty'))}

          {tab === 'products' && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.length === 0 && <p className="text-sm text-gray-500">{t('admin.products.empty')}</p>}
              {products.map((p) => (
                <div key={p.id} className="flex gap-3 rounded-2xl bg-white border border-gray-100 shadow-sm p-4">
                  <ProductImage src={p.image_url} alt={p.name} className="h-16 w-16 shrink-0 rounded-xl object-cover bg-gray-100" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 truncate">{p.name}</h3>
                    <p className="text-xs text-gray-500">₹{p.price_per_kg}{t('customer.perKg')} · {p.quantity_kg} kg · {p.location || '—'}</p>
                    <p className="mt-1 text-[11px] text-gray-400">{p.category} · {p.is_available ? t('customer.inStock') : t('customer.outOfStock')}</p>
                  </div>
                  <button onClick={() => deleteProduct(p.id)} className="shrink-0 self-start rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          )}

          {tab === 'markets' && (
            <>
              <button onClick={() => setShowMarketForm(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition"><Plus size={16} /> {t('admin.markets.add')}</button>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {markets.map((m) => (
                  <div key={m.id} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{m.name}</h3>
                        <p className="mt-1 text-xs text-gray-500">{m.location}{m.district ? ` · ${m.district}` : ''}</p>
                      </div>
                      <button onClick={() => deleteMarket(m.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"><Trash2 size={15} /></button>
                    </div>
                    {m.schedule_text && <p className="mt-2 text-xs text-green-700 font-medium">{m.schedule_text}</p>}
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'prices' && (
            <>
              <button onClick={() => setShowPriceForm(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition"><Plus size={16} /> {t('admin.prices.add')}</button>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-100 shadow-sm bg-white">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-green-50">
                    <tr>
                      {[t('admin.commodity'), t('markets.prices.min'), t('markets.prices.max'), t('admin.avg'), t('admin.market'), t('markets.prices.date'), t('admin.actions')].map((h) => (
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
                        <td className="px-4 py-3 font-semibold text-green-700">₹{p.avg_price ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-600">{p.market_name ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-500">{p.price_date}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => deletePrice(p.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"><Trash2 size={15} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === 'messages' && (
            <div className="mt-5 space-y-3">
              {messages.length === 0 && <p className="text-sm text-gray-500">{t('admin.messages.empty')}</p>}
              {messages.map((m) => (
                <div key={m.id} className={`rounded-2xl border shadow-sm p-5 ${m.is_read ? 'bg-white border-gray-100' : 'bg-green-50/60 border-green-100'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{m.subject || '—'}</p>
                      <p className="text-xs text-gray-500">{m.sender_name} · {m.sender_email} · {new Date(m.created_at).toLocaleString()}</p>
                      <p className="mt-2 text-sm text-gray-600 leading-relaxed">{m.message}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button onClick={() => toggleRead(m)} className="rounded-lg p-2 text-gray-500 hover:bg-green-50 hover:text-green-700 transition" title={m.is_read ? t('admin.unread') : t('admin.read')}>
                        {m.is_read ? <MailOpen size={16} /> : <Mail size={16} />}
                      </button>
                      <button onClick={() => deleteMessage(m.id)} className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 transition"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Market modal */}
      {showMarketForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowMarketForm(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900">{t('admin.markets.add')}</h3>
              <button onClick={() => setShowMarketForm(false)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><X size={18} /></button>
            </div>
            <form onSubmit={submitMarket} className="space-y-4">
              <div><label className={labelCls}>{t('admin.name')}</label><input type="text" required value={marketForm.name} onChange={(e) => setMarketForm({ ...marketForm, name: e.target.value })} className={inputCls} /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className={labelCls}>{t('admin.locationCol')}</label><input type="text" required value={marketForm.location} onChange={(e) => setMarketForm({ ...marketForm, location: e.target.value })} className={inputCls} /></div>
                <div><label className={labelCls}>{t('markets.all')}</label><input type="text" value={marketForm.district} onChange={(e) => setMarketForm({ ...marketForm, district: e.target.value })} className={inputCls} /></div>
              </div>
              <div><label className={labelCls}>{t('markets.schedule')}</label><input type="text" value={marketForm.schedule_text} onChange={(e) => setMarketForm({ ...marketForm, schedule_text: e.target.value })} className={inputCls} /></div>
              <div><label className={labelCls}>{t('farmer.description')}</label><textarea rows={3} value={marketForm.description} onChange={(e) => setMarketForm({ ...marketForm, description: e.target.value })} className={inputCls} /></div>
              <button type="submit" disabled={saving} className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition">{t('common.save')}</button>
            </form>
          </div>
        </div>
      )}

      {/* Price modal */}
      {showPriceForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowPriceForm(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900">{t('admin.prices.add')}</h3>
              <button onClick={() => setShowPriceForm(false)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"><X size={18} /></button>
            </div>
            <form onSubmit={submitPrice} className="space-y-4">
              <div><label className={labelCls}>{t('admin.commodity')}</label><input type="text" required value={priceForm.commodity} onChange={(e) => setPriceForm({ ...priceForm, commodity: e.target.value })} className={inputCls} /></div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div><label className={labelCls}>{t('markets.prices.min')}</label><input type="number" step="0.01" min="0" value={priceForm.min_price} onChange={(e) => setPriceForm({ ...priceForm, min_price: e.target.value })} className={inputCls} /></div>
                <div><label className={labelCls}>{t('markets.prices.max')}</label><input type="number" step="0.01" min="0" value={priceForm.max_price} onChange={(e) => setPriceForm({ ...priceForm, max_price: e.target.value })} className={inputCls} /></div>
                <div><label className={labelCls}>{t('admin.avg')}</label><input type="number" step="0.01" min="0" value={priceForm.avg_price} onChange={(e) => setPriceForm({ ...priceForm, avg_price: e.target.value })} className={inputCls} /></div>
              </div>
              <div><label className={labelCls}>{t('admin.market')}</label><input type="text" value={priceForm.market_name} onChange={(e) => setPriceForm({ ...priceForm, market_name: e.target.value })} className={inputCls} /></div>
              <button type="submit" disabled={saving} className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition">{t('common.save')}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
