import { useState } from 'react';
import { CalendarDays, Sprout, Sun, CloudRain } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface CropEntry {
  crop: string;
  cropKn: string;
  season: 'Kharif' | 'Rabi' | 'Zaid';
  sowing: string;
  sowingKn: string;
  harvesting: string;
  harvestingKn: string;
  soil: string;
  soilKn: string;
  notes: string;
  notesKn: string;
}

const CROP_CALENDAR: CropEntry[] = [
  { crop: 'Ragi (Finger Millet)', cropKn: 'ರಾಗಿ', season: 'Kharif', sowing: 'June – July', sowingKn: 'ಜೂನ್ – ಜುಲೈ', harvesting: 'October – November', harvestingKn: 'ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್', soil: 'Red Loamy', soilKn: 'ಕೆಂಪು ಮಣ್ಣು', notes: 'Drought-tolerant staple crop; ideal for rainfed areas.', notesKn: 'ಬರ ನಿರೋಧಕ ಬೆಳೆ; ಮಳೆಯಾಶ್ರಿತ ಪ್ರದೇಶಗಳಿಗೆ ಸೂಕ್ತ.' },
  { crop: 'Paddy (Rice)', cropKn: 'ಭತ್ತ (ಅಕ್ಕಿ)', season: 'Kharif', sowing: 'June – August', sowingKn: 'ಜೂನ್ – ಆಗಸ್ಟ್', harvesting: 'November – December', harvestingKn: 'ನವೆಂಬರ್ – ಡಿಸೆಂಬರ್', soil: 'Clay / Alluvial', soilKn: 'ಜೇಡಿ / ಮೆಕ್ಕಲು ಮಣ್ಣು', notes: 'Requires standing water; transplant 21-day seedlings.', notesKn: 'ನೀರು ನಿಲ್ಲುವ ಭೂಮಿ ಅಗತ್ಯ; 21 ದಿನಗಳ ಸಸಿ ನಾಟಿ ಮಾಡಿ.' },
  { crop: 'Tur Dal (Pigeon Pea)', cropKn: 'ತೊಗರಿ ಬೇಳೆ', season: 'Kharif', sowing: 'June – July', sowingKn: 'ಜೂನ್ – ಜುಲೈ', harvesting: 'December – January', harvestingKn: 'ಡಿಸೆಂಬರ್ – ಜನವರಿ', soil: 'Black / Red', soilKn: 'ಕಪ್ಪು / ಕೆಂಪು ಮಣ್ಣು', notes: 'Good intercrop with millets or groundnut.', notesKn: 'ರಾಗಿ ಅಥವಾ ಶೇಂಗಾ ಜೊತೆ ಮಿಶ್ರ ಬೆಳೆಗೆ ಉತ್ತಮ.' },
  { crop: 'Wheat', cropKn: 'ಗೋಧಿ', season: 'Rabi', sowing: 'November – December', sowingKn: 'ನವೆಂಬರ್ – ಡಿಸೆಂಬರ್', harvesting: 'March – April', harvestingKn: 'ಮಾರ್ಚ್ – ಏಪ್ರಿಲ್', soil: 'Loamy', soilKn: 'ಫಲವತ್ತಾದ ಮಣ್ಣು', notes: 'Cool weather crop; irrigate at crown root initiation.', notesKn: 'ತಂಪು ಹವಾಮಾನದ ಬೆಳೆ; ಬೇರು ಬಿಡುವ ಹಂತದಲ್ಲಿ ನೀರಾವರಿ ನೀಡಿ.' },
  { crop: 'Bengal Gram (Chana)', cropKn: 'ಕಡಲೆ', season: 'Rabi', sowing: 'October – November', sowingKn: 'ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್', harvesting: 'February – March', harvestingKn: 'ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್', soil: 'Black Cotton', soilKn: 'ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು', notes: 'Requires minimal irrigation; fixes atmospheric nitrogen.', notesKn: 'ಕಡಿಮೆ ನೀರಾವರಿ ಸಾಕು; ಮಣ್ಣಿನ ಸಾರಜನಕ ಹೆಚ್ಚಿಸುತ್ತದೆ.' },
  { crop: 'Onion (Rabi)', cropKn: 'ಈರುಳ್ಳಿ (ರಬಿ)', season: 'Rabi', sowing: 'November – January', sowingKn: 'ನವೆಂಬರ್ – ಜನವರಿ', harvesting: 'March – May', harvestingKn: 'ಮಾರ್ಚ್ – ಮೇ', soil: 'Sandy Loam', soilKn: 'ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣು', notes: 'Avoid waterlogging; cure bulbs before storage.', notesKn: 'ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ; ಸಂಗ್ರಹಿಸುವ ಮುನ್ನ ಒಣಗಿಸಿ.' },
  { crop: 'Watermelon', cropKn: 'ಕಲ್ಲಂಗಡಿ', season: 'Zaid', sowing: 'February – March', sowingKn: 'ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್', harvesting: 'May – June', harvestingKn: 'ಮೇ – ಜೂನ್', soil: 'Sandy Loam', soilKn: 'ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣು', notes: 'High summer demand; drip irrigation recommended.', notesKn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ; ಹನಿ ನೀರಾವರಿ ಉತ್ತಮ.' },
  { crop: 'Cucumber & Gourds', cropKn: 'ಸೌತೆಕಾಯಿ ಮತ್ತು ಸೋರೆಕಾಯಿ', season: 'Zaid', sowing: 'February – April', sowingKn: 'ಫೆಬ್ರವರಿ – ಏಪ್ರಿಲ್', harvesting: 'April – June', harvestingKn: 'ಏಪ್ರಿಲ್ – ಜೂನ್', soil: 'Well-drained Loam', soilKn: 'ನೀರು ಬಸಿದುಹೋಗುವ ಮಣ್ಣು', notes: 'Fast-growing summer vegetables with quick returns.', notesKn: 'ಬೇಗ ಬೆಳೆಯುವ ಬೇಸಿಗೆ ತರಕಾರಿಗಳು; ತ್ವರಿತ ಆದಾಯ.' },
];

export function CropCalendarPage() {
  const { lang } = useApp();
  const kn = lang === 'kn';
  const [season, setSeason] = useState<'All' | 'Kharif' | 'Rabi' | 'Zaid'>('All');

  const filtered = season === 'All' ? CROP_CALENDAR : CROP_CALENDAR.filter((c) => c.season === season);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
            <CalendarDays size={14} /> {kn ? 'ಋತುಮಾನ ಯೋಜನೆ' : 'Seasonal Planning'}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">
            {kn ? 'ಋತುಮಾನದ ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್' : 'Seasonal Crop Calendar'}
          </h1>
          <p className="text-gray-600 mt-1">
            {kn
              ? 'ಖಾರಿಫ್, ರಬಿ ಮತ್ತು ಜೈದ್ ಋತುಗಳಲ್ಲಿ ಸೂಕ್ತ ಬೆಳೆಗಳು, ಬಿತ್ತನೆ ಮತ್ತು ಕೊಯ್ಲು ಅವಧಿಗಳು.'
              : 'Suitable crops, sowing windows, and harvesting periods across Kharif, Rabi, and Zaid seasons.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Kharif', 'Rabi', 'Zaid'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSeason(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                season === s
                  ? 'bg-green-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {s === 'All' ? (kn ? 'ಎಲ್ಲಾ ಋತುಗಳು' : 'All Seasons') : s === 'Kharif' ? (kn ? 'ಖಾರಿಫ್' : 'Kharif') : s === 'Rabi' ? (kn ? 'ರಬಿ' : 'Rabi') : (kn ? 'ಜೈದ್' : 'Zaid')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div key={item.crop} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 font-bold text-gray-900 text-lg">
                <Sprout size={18} className="text-green-600" />
                {kn ? item.cropKn : item.crop}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                item.season === 'Kharif'
                  ? 'bg-sky-100 text-sky-800'
                  : item.season === 'Rabi'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {item.season === 'Kharif' ? (kn ? 'ಖಾರಿಫ್' : 'Kharif') : item.season === 'Rabi' ? (kn ? 'ರಬಿ' : 'Rabi') : (kn ? 'ಜೈದ್' : 'Zaid')}
              </span>
            </div>
            <div className="space-y-1.5 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <CloudRain size={15} className="text-green-600 shrink-0" />
                <span><strong>{kn ? 'ಬಿತ್ತನೆ:' : 'Sowing:'}</strong> {kn ? item.sowingKn : item.sowing}</span>
              </div>
              <div className="flex items-center gap-2">
                <Sun size={15} className="text-amber-500 shrink-0" />
                <span><strong>{kn ? 'ಕೊಯ್ಲು:' : 'Harvesting:'}</strong> {kn ? item.harvestingKn : item.harvesting}</span>
              </div>
              <div className="text-xs text-gray-500 pt-1">
                <strong>{kn ? 'ಮಣ್ಣು:' : 'Soil:'}</strong> {kn ? item.soilKn : item.soil}
              </div>
              <p className="text-xs text-gray-600 pt-2 border-t border-gray-100">{kn ? item.notesKn : item.notes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
