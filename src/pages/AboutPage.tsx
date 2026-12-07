import { useApp } from '@/lib/AppContext';
import { Target, Lightbulb, Wrench, Cpu } from 'lucide-react';

const WHY_IMGS = [
  'https://images.pexels.com/photos/20527467/pexels-photo-20527467.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/11688197/pexels-photo-11688197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

export function AboutPage() {
  const { t } = useApp();
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">{t('about.title')}</h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-7">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 text-green-700"><Target size={22} /></span>
          <h2 className="mt-4 text-xl font-semibold text-gray-900">{t('about.mission.title')}</h2>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">{t('about.mission.body')}</p>
        </div>
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-7">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 text-green-700"><Lightbulb size={22} /></span>
          <h2 className="mt-4 text-xl font-semibold text-gray-900">{t('about.why.title')}</h2>
          <ul className="mt-3 space-y-2.5">
            {[t('about.why.1'), t('about.why.2'), t('about.why.3')].map((item) => (
              <li key={item} className="text-sm text-gray-600 leading-relaxed list-disc list-inside">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 items-center">
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-7">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-100 text-green-700"><Wrench size={22} /></span>
          <h2 className="mt-4 text-xl font-semibold text-gray-900">{t('about.how.title')}</h2>
          <ul className="mt-3 space-y-2.5">
            {[t('about.how.1'), t('about.how.2'), t('about.how.3')].map((item) => (
              <li key={item} className="text-sm text-gray-600 leading-relaxed list-disc list-inside">{item}</li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src={WHY_IMGS[0]} alt="Farmers washing leafy greens" className="h-52 w-full rounded-2xl object-cover" />
          <img src={WHY_IMGS[1]} alt="Farmers harvesting crops" className="h-52 w-full rounded-2xl object-cover mt-6" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-r from-green-700 to-green-600 p-7 text-white">
        <span className="flex items-center gap-2 font-semibold"><Cpu size={20} /> {t('about.tech.title')}</span>
        <p className="mt-3 text-sm leading-relaxed text-green-50">{t('about.tech.body')}</p>
      </div>
    </div>
  );
}
