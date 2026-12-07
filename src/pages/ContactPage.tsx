import { useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { LoaderCircle, Mail, Send, MapPin } from 'lucide-react';

export function ContactPage() {
  const { t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setSent(false);
    setError(false);
    const { error: err } = await supabase.from('contact_messages').insert({
      sender_name: name,
      sender_email: email,
      subject: subject || null,
      message,
    });
    setBusy(false);
    if (err) {
      setError(true);
      return;
    }
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition';
  const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900">{t('contact.title')}</h1>
      <p className="mt-1 text-sm text-gray-500">{t('contact.subtitle')}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <form onSubmit={handleSubmit} className="md:col-span-3 rounded-2xl bg-white border border-gray-100 shadow-sm p-7 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>{t('contact.name')}</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>{t('contact.email')}</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>{t('contact.subject')}</label>
            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>{t('contact.message')}</label>
            <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={inputCls} />
          </div>

          {sent && <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">{t('contact.success')}</div>}
          {error && <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{t('contact.error')}</div>}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60 transition"
          >
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
            {t('contact.send')}
          </button>
        </form>

        <div className="md:col-span-2 space-y-4">
          <div className="rounded-2xl bg-green-50 border border-green-100 p-6">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-green-600 text-white"><Mail size={18} /></span>
            <h3 className="mt-3 font-semibold text-gray-900">{t('contact.title')}</h3>
            <p className="mt-1 text-sm text-gray-600">support@farmconnect.example</p>
          </div>
          <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-green-100 text-green-700"><MapPin size={18} /></span>
            <h3 className="mt-3 font-semibold text-gray-900">{t('contact.office')}</h3>
            <p className="mt-1 text-sm text-gray-600 leading-relaxed">{t('contact.officeAddress')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
