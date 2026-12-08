import { Landmark, ExternalLink, ShieldCheck, Sprout, Coins, FileText } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface Scheme {
  id: string;
  name: string;
  nameKn: string;
  category: string;
  categoryKn: string;
  benefit: string;
  benefitKn: string;
  eligibility: string;
  eligibilityKn: string;
  officialUrl: string;
  icon: typeof Landmark;
}

const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    nameKn: 'ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)',
    category: 'Income Support',
    categoryKn: 'ಆದಾಯ ಬೆಂಬಲ',
    benefit: '₹6,000 per year in three equal installments of ₹2,000 directly to farmer bank accounts.',
    benefitKn: 'ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗಳಿಗೆ ನೇರವಾಗಿ ₹2,000 ರಂತೆ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ವಾರ್ಷಿಕ ₹6,000.',
    eligibility: 'All landholding farmer families with cultivable land.',
    eligibilityKn: 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳು.',
    officialUrl: 'https://pmkisan.gov.in/',
    icon: Coins,
  },
  {
    id: 'pmfby',
    name: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    nameKn: 'ಪಿಎಂಎಫ್‌ಬಿವೈ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ)',
    category: 'Crop Insurance',
    categoryKn: 'ಬೆಳೆ ವಿಮೆ',
    benefit: 'Comprehensive crop insurance against natural calamities, pests, and diseases at low farmer premiums (2% Kharif, 1.5% Rabi).',
    benefitKn: 'ಪ್ರಕೃತಿ ವಿಕೋಪ, ಕೀಟ ಮತ್ತು ರೋಗಗಳ ವಿರುದ್ಧ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ (ಖಾರಿಫ್ 2%, ರಬಿ 1.5%) ಸಮಗ್ರ ಬೆಳೆ ವಿಮೆ.',
    eligibility: 'All farmers growing notified crops in notified areas.',
    eligibilityKn: 'ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು.',
    officialUrl: 'https://pmfby.gov.in/',
    icon: ShieldCheck,
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    nameKn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)',
    category: 'Agricultural Credit',
    categoryKn: 'ಕೃಷಿ ಸಾಲ',
    benefit: 'Short-term credit for crop cultivation, post-harvest expenses, and farm maintenance at subsidized interest rates.',
    benefitKn: 'ಬೆಳೆ ಸಾಗುವಳಿ, ಕೊಯ್ಲಿನ ನಂತರದ ವೆಚ್ಚ ಮತ್ತು ಕೃಷಿ ನಿರ್ವಹಣೆಗೆ ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ ಅಲ್ಪಾವಧಿ ಸಾಲ.',
    eligibility: 'Individual farmers, tenant farmers, oral lessees, and SHGs.',
    eligibilityKn: 'ವೈಯಕ್ತಿಕ ರೈತರು, ಗೇಣಿ ರೈತರು ಮತ್ತು ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು.',
    officialUrl: 'https://www.myscheme.gov.in/schemes/kcc',
    icon: Landmark,
  },
  {
    id: 'soil-health',
    name: 'Soil Health Card Scheme',
    nameKn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ',
    category: 'Soil & Fertilizer Subsidy',
    categoryKn: 'ಮಣ್ಣು ಮತ್ತು ರಸಗೊಬ್ಬರ ಸಹಾಯಧನ',
    benefit: 'Free soil testing and crop-wise nutrient recommendations to reduce fertilizer costs and improve yield.',
    benefitKn: 'ರಸಗೊಬ್ಬರ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋಷಕಾಂಶ ಸಲಹೆ.',
    eligibility: 'All farmers across India.',
    eligibilityKn: 'ಭಾರತದ ಎಲ್ಲಾ ರೈತರು.',
    officialUrl: 'https://soilhealth.dac.gov.in/',
    icon: Sprout,
  },
  {
    id: 'raita-siri',
    name: 'Karnataka Raitha Siri & Millet Subsidy',
    nameKn: 'ಕರ್ನಾಟಕ ರೈತ ಸಿರಿ ಮತ್ತು ಸಿರಿಧಾನ್ಯ ಸಹಾಯಧನ',
    category: 'State Subsidy',
    categoryKn: 'ರಾಜ್ಯ ಸಹಾಯಧನ',
    benefit: 'Financial incentive per hectare for farmers cultivating minor millets like Ragi, Jowar, and Foxtail Millet.',
    benefitKn: 'ರಾಗಿ, ಜೋಳ ಮತ್ತು ನವಣೆ ಮುಂತಾದ ಸಿರಿಧಾನ್ಯ ಬೆಳೆಯುವ ರೈತರಿಗೆ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ಆರ್ಥಿಕ ಪ್ರೋತ್ಸಾಹ.',
    eligibility: 'Registered farmers in Karnataka.',
    eligibilityKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ನೋಂದಾಯಿತ ರೈತರು.',
    officialUrl: 'https://raitamitra.karnataka.gov.in/',
    icon: FileText,
  },
];

export function GovtSchemesPage() {
  const { lang } = useApp();
  const kn = lang === 'kn';
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-2">
          <Landmark size={14} /> {kn ? 'ಸರ್ಕಾರಿ ಬೆಂಬಲ' : 'Government Support'}
        </span>
        <h1 className="text-3xl font-bold text-gray-900">
          {kn ? 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸಹಾಯಧನ' : 'Government Schemes & Subsidies'}
        </h1>
        <p className="text-gray-600 mt-1">
          {kn
            ? 'PM-KISAN, ಬೆಳೆ ವಿಮೆ, ಕೃಷಿ ಸಹಾಯಧನ ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಜಿ ಲಿಂಕ್‌ಗಳ ಮಾಹಿತಿ.'
            : 'Information about PM-KISAN, crop insurance, agricultural subsidies, and official application portals.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SCHEMES.map((scheme) => {
          const Icon = scheme.icon;
          return (
            <div key={scheme.id} className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-green-100 text-green-700 flex items-center justify-center shrink-0">
                    <Icon size={22} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                    {kn ? scheme.categoryKn : scheme.category}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-gray-900">{kn ? scheme.nameKn : scheme.name}</h2>
                <p className="text-sm text-gray-700 mt-2 leading-relaxed">{kn ? scheme.benefitKn : scheme.benefit}</p>
                <p className="text-xs text-gray-500 mt-3">
                  <span className="font-semibold text-gray-700">{kn ? 'ಅರ್ಹತೆ:' : 'Eligibility:'}</span> {kn ? scheme.eligibilityKn : scheme.eligibility}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100">
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 hover:underline"
                >
                  {kn ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ / ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Apply / Visit Official Portal'} <ExternalLink size={15} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
