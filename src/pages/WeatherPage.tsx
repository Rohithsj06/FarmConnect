import { useState } from 'react';
import { CloudSun, Droplets, Wind, AlertTriangle, Thermometer, MapPin, CloudRain } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface DistrictWeather {
  district: string;
  tempC: number;
  condition: string;
  humidity: number;
  rainfallMm: number;
  windKmh: number;
  alert?: string;
  forecast: { day: string; temp: string; rain: string; condition: string }[];
}

const WEATHER_DATA: DistrictWeather[] = [
  {
    district: 'Bengaluru Rural',
    tempC: 26,
    condition: 'Partly Cloudy',
    humidity: 64,
    rainfallMm: 4,
    windKmh: 12,
    alert: 'Light evening showers expected. Plan harvesting of dry grains accordingly.',
    forecast: [
      { day: 'Today', temp: '26°C / 18°C', rain: '20%', condition: 'Partly Cloudy' },
      { day: 'Tomorrow', temp: '25°C / 17°C', rain: '45%', condition: 'Light Rain' },
      { day: 'Wed', temp: '27°C / 18°C', rain: '10%', condition: 'Sunny' },
      { day: 'Thu', temp: '28°C / 19°C', rain: '5%', condition: 'Clear Sky' },
    ],
  },
  {
    district: 'Mandya',
    tempC: 29,
    condition: 'Sunny & Warm',
    humidity: 52,
    rainfallMm: 0,
    windKmh: 14,
    forecast: [
      { day: 'Today', temp: '29°C / 19°C', rain: '5%', condition: 'Sunny' },
      { day: 'Tomorrow', temp: '30°C / 20°C', rain: '10%', condition: 'Mostly Sunny' },
      { day: 'Wed', temp: '28°C / 19°C', rain: '25%', condition: 'Partly Cloudy' },
      { day: 'Thu', temp: '27°C / 18°C', rain: '30%', condition: 'Scattered Showers' },
    ],
  },
  {
    district: 'Kolar',
    tempC: 27,
    condition: 'Mild Breeze',
    humidity: 58,
    rainfallMm: 2,
    windKmh: 16,
    alert: 'Moderate winds (16 km/h). Secure young tomato & vegetable trellises.',
    forecast: [
      { day: 'Today', temp: '27°C / 17°C', rain: '15%', condition: 'Mild Breeze' },
      { day: 'Tomorrow', temp: '26°C / 17°C', rain: '35%', condition: 'Cloudy' },
      { day: 'Wed', temp: '27°C / 18°C', rain: '10%', condition: 'Sunny' },
      { day: 'Thu', temp: '28°C / 18°C', rain: '5%', condition: 'Clear' },
    ],
  },
  {
    district: 'Mysuru',
    tempC: 28,
    condition: 'Pleasant',
    humidity: 60,
    rainfallMm: 1,
    windKmh: 11,
    forecast: [
      { day: 'Today', temp: '28°C / 19°C', rain: '15%', condition: 'Pleasant' },
      { day: 'Tomorrow', temp: '27°C / 18°C', rain: '40%', condition: 'Light Showers' },
      { day: 'Wed', temp: '28°C / 19°C', rain: '20%', condition: 'Partly Cloudy' },
      { day: 'Thu', temp: '29°C / 19°C', rain: '10%', condition: 'Sunny' },
    ],
  },
];

export function WeatherPage() {
  const { lang } = useApp();
  const kn = lang === 'kn';
  const [selected, setSelected] = useState(WEATHER_DATA[0].district);
  const current = WEATHER_DATA.find((w) => w.district === selected) || WEATHER_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-2">
            <CloudSun size={14} /> {kn ? 'ರೈತರ ಹವಾಮಾನ ಸಲಹೆ' : 'Farmer Weather Advisory'}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">
            {kn ? 'ಹವಾಮಾನ ಮಾಹಿತಿ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು' : 'Weather Information & Alerts'}
          </h1>
          <p className="text-gray-600 mt-1">
            {kn
              ? 'ರೈತರಿಗಾಗಿ ತಾಪಮಾನ, ಮಳೆ ಮುನ್ಸೂಚನೆ, ತೇವಾಂಶ ಮತ್ತು ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳು.'
              : 'Temperature, rainfall forecast, humidity, and actionable weather alerts for farmers.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-green-600" />
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {WEATHER_DATA.map((w) => (
              <option key={w.district} value={w.district}>
                {w.district}
              </option>
            ))}
          </select>
        </div>
      </div>

      {current.alert && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <div>
            <h2 className="font-semibold text-amber-900 text-sm">
              {kn ? `${current.district} ಜಿಲ್ಲೆಗೆ ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ` : `Weather Alert for ${current.district}`}
            </h2>
            <p className="text-amber-800 text-sm mt-0.5">{current.alert}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between text-gray-500 text-sm mb-2">
            <span>{kn ? 'ತಾಪಮಾನ' : 'Temperature'}</span>
            <Thermometer size={18} className="text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{current.tempC}°C</div>
          <div className="text-xs text-gray-500 mt-1">{current.condition}</div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between text-gray-500 text-sm mb-2">
            <span>{kn ? 'ತೇವಾಂಶ' : 'Humidity'}</span>
            <Droplets size={18} className="text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{current.humidity}%</div>
          <div className="text-xs text-gray-500 mt-1">{kn ? 'ಸಾಪೇಕ್ಷ ತೇವಾಂಶ' : 'Relative humidity'}</div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between text-gray-500 text-sm mb-2">
            <span>{kn ? 'ಮಳೆ (24 ಗಂಟೆ)' : 'Rainfall (24h)'}</span>
            <CloudRain size={18} className="text-sky-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{current.rainfallMm} mm</div>
          <div className="text-xs text-gray-500 mt-1">{kn ? 'ನಿರೀಕ್ಷಿತ ಮಳೆ' : 'Expected precipitation'}</div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between text-gray-500 text-sm mb-2">
            <span>{kn ? 'ಗಾಳಿಯ ವೇಗ' : 'Wind Speed'}</span>
            <Wind size={18} className="text-teal-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{current.windKmh} km/h</div>
          <div className="text-xs text-gray-500 mt-1">{kn ? 'ಮೇಲ್ಮೈ ಗಾಳಿ' : 'Surface wind'}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {kn ? `4-ದಿನಗಳ ಮುನ್ಸೂಚನೆ — ${current.district}` : `4-Day Forecast — ${current.district}`}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {current.forecast.map((f) => (
            <div key={f.day} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="font-semibold text-gray-900">{f.day}</div>
              <div className="text-sm text-gray-600 mt-1">{f.condition}</div>
              <div className="text-lg font-bold text-green-700 mt-2">{f.temp}</div>
              <div className="text-xs text-sky-700 mt-1">
                {kn ? 'ಮಳೆ ಸಾಧ್ಯತೆ:' : 'Rain chance:'} {f.rain}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
