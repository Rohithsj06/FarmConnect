import { useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function HelpPage() {
  const { t } = useApp();
  const [open, setOpen] = useState<number | null>(0);

  const faqs = [1, 2, 3, 4, 5, 6].map((i) => ({
    q: t(`help.q${i}`),
    a: t(`help.a${i}`),
  }));

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-green-100 text-green-700">
          <HelpCircle size={24} />
        </span>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">{t('help.title')}</h1>
        <p className="mt-1 text-sm text-gray-500">{t('help.subtitle')}</p>
      </div>

      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-green-50/50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-900">{f.q}</span>
              <ChevronDown size={18} className={`shrink-0 text-green-600 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && (
              <div className="px-5 pb-5">
                <p className="text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
