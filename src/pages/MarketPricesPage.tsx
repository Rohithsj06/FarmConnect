import { useState } from 'react';
import { TrendingUp, Download, Search, MapPin, Calendar, ExternalLink, ArrowUpDown } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

interface MarketPriceItem {
  id: string;
  commodity: string;
  commodityKn: string;
  variety: string;
  market: string;
  marketKn: string;
  district: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  unitKn: string;
  date: string;
  source: string;
}

const APMC_PRICES: MarketPriceItem[] = [
  { id: '1', commodity: 'Tomato', commodityKn: 'ಟೊಮೆಟೊ', variety: 'Local Hybrid', market: 'Kolar APMC', marketKn: 'ಕೋಲಾರ APMC', district: 'Kolar', minPrice: 1400, maxPrice: 2200, modalPrice: 1850, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / Karnataka APMC' },
  { id: '2', commodity: 'Onion', commodityKn: 'ಈರುಳ್ಳಿ', variety: 'Bellary Red', market: 'Yeshwanthpur APMC', marketKn: 'ಯಶವಂತಪುರ APMC', district: 'Bengaluru', minPrice: 1800, maxPrice: 2700, modalPrice: 2300, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / Karnataka APMC' },
  { id: '3', commodity: 'Potato', commodityKn: 'ಆಲೂಗಡ್ಡೆ', variety: 'Jyoti', market: 'Hassan APMC', marketKn: 'ಹಾಸನ APMC', district: 'Hassan', minPrice: 1500, maxPrice: 2100, modalPrice: 1800, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / Karnataka APMC' },
  { id: '4', commodity: 'Ragi (Finger Millet)', commodityKn: 'ರಾಗಿ', variety: 'GPU-28', market: 'Mandya APMC', marketKn: 'ಮಂಡ್ಯ APMC', district: 'Mandya', minPrice: 3200, maxPrice: 3850, modalPrice: 3550, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Krishi Marata Vahini' },
  { id: '5', commodity: 'Paddy (Rice)', commodityKn: 'ಭತ್ತ (ಅಕ್ಕಿ)', variety: 'Sona Masoori', market: 'Mysuru APMC', marketKn: 'ಮೈಸೂರು APMC', district: 'Mysuru', minPrice: 2400, maxPrice: 2950, modalPrice: 2700, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Krishi Marata Vahini' },
  { id: '6', commodity: 'Tur Dal (Arhar)', commodityKn: 'ತೊಗರಿ ಬೇಳೆ', variety: 'Whole', market: 'Kalaburagi APMC', marketKn: 'ಕಲಬುರಗಿ APMC', district: 'Kalaburagi', minPrice: 7200, maxPrice: 8400, modalPrice: 7850, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / e-NAM' },
  { id: '7', commodity: 'Green Chilli', commodityKn: 'ಹಸಿ ಮೆಣಸಿನಕಾಯಿ', variety: 'Guntur', market: 'Belagavi APMC', marketKn: 'ಬೆಳಗಾವಿ APMC', district: 'Belagavi', minPrice: 2800, maxPrice: 4100, modalPrice: 3500, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / Karnataka APMC' },
  { id: '8', commodity: 'Coconut', commodityKn: 'ತೆಂಗಿನಕಾಯಿ', variety: 'Medium', market: 'Tumakuru APMC', marketKn: 'ತುಮಕೂರು APMC', district: 'Tumakuru', minPrice: 1100, maxPrice: 1550, modalPrice: 1320, unit: '100 Nuts', unitKn: '100 ಕಾಯಿ', date: '2026-12-08', source: 'Krishi Marata Vahini' },
  { id: '9', commodity: 'Banana', commodityKn: 'ಬಾಳೆಹಣ್ಣು', variety: 'Yelakki', market: 'Bengaluru KR Market', marketKn: 'ಬೆಂಗಳೂರು ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ', district: 'Bengaluru', minPrice: 3600, maxPrice: 4800, modalPrice: 4200, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'HOPCOMS' },
  { id: '10', commodity: 'Groundnut', commodityKn: 'ಶೇಂಗಾ (ಕಡಲೆಕಾಯಿ)', variety: 'TMV-2', market: 'Chitradurga APMC', marketKn: 'ಚಿತ್ರದುರ್ಗ APMC', district: 'Chitradurga', minPrice: 5400, maxPrice: 6300, modalPrice: 5900, unit: 'Quintal', unitKn: 'ಕ್ವಿಂಟಾಲ್', date: '2026-12-08', source: 'Agmarknet / e-NAM' },
];

export function MarketPricesPage() {
  const { lang } = useApp();
  const kn = lang === 'kn';
  const [search, setSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [sortAsc, setSortAsc] = useState(true);

  const districts = ['All', ...Array.from(new Set(APMC_PRICES.map((p) => p.district)))];

  const filtered = APMC_PRICES.filter((item) => {
    const matchesSearch =
      item.commodity.toLowerCase().includes(search.toLowerCase()) ||
      item.market.toLowerCase().includes(search.toLowerCase()) ||
      item.variety.toLowerCase().includes(search.toLowerCase());
    const matchesDistrict = districtFilter === 'All' || item.district === districtFilter;
    return matchesSearch && matchesDistrict;
  }).sort((a, b) => (sortAsc ? a.modalPrice - b.modalPrice : b.modalPrice - a.modalPrice));

  function downloadCsvReport() {
    const headers = ['Commodity', 'Variety', 'Market', 'District', 'Min Price (INR)', 'Max Price (INR)', 'Modal Price (INR)', 'Unit', 'Date', 'Source'];
    const rows = filtered.map((p) => [
      p.commodity,
      p.variety,
      p.market,
      p.district,
      p.minPrice,
      p.maxPrice,
      p.modalPrice,
      p.unit,
      p.date,
      p.source,
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apmc-market-prices-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 mb-2">
            <TrendingUp size={14} /> {kn ? 'ದೈನಂದಿನ APMC ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು' : 'Daily APMC Market Prices'}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">
            {kn ? 'ನೇರ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಬೆಲೆ ಹೋಲಿಕೆ' : 'Live Market Prices & Price Comparison'}
          </h1>
          <p className="text-gray-600 mt-1">
            {kn
              ? 'ದಿನಾಂಕ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲದೊಂದಿಗೆ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಗಳ ಕನಿಷ್ಠ, ಗರಿಷ್ಠ ಮತ್ತು ಮಾದರಿ ಬೆಲೆಗಳು.'
              : 'Current APMC minimum, maximum, and modal prices across local markets with date and official source.'}
          </p>
        </div>
        <button
          onClick={downloadCsvReport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors shadow-sm self-start"
        >
          <Download size={18} /> {kn ? 'ಬೆಲೆ ವರದಿ ಡೌನ್‌ಲೋಡ್ (CSV)' : 'Download Price Report (CSV)'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search commodity, variety, or APMC market..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {districts.map((d) => (
            <option key={d} value={d}>
              {d === 'All' ? 'All Districts' : d}
            </option>
          ))}
        </select>
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 font-medium text-gray-700"
        >
          <ArrowUpDown size={16} />
          Price: {sortAsc ? 'Low to High' : 'High to Low'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase">
                <th className="py-3.5 px-4">{kn ? 'ಬೆಳೆ / ಉತ್ಪನ್ನ' : 'Commodity'}</th>
                <th className="py-3.5 px-4">{kn ? 'ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಸ್ಥಳ' : 'Market & Location'}</th>
                <th className="py-3.5 px-4">{kn ? 'ಕನಿಷ್ಠ ಬೆಲೆ' : 'Min Price'}</th>
                <th className="py-3.5 px-4">{kn ? 'ಗರಿಷ್ಠ ಬೆಲೆ' : 'Max Price'}</th>
                <th className="py-3.5 px-4">{kn ? 'ಮಾದರಿ ಬೆಲೆ' : 'Modal Price'}</th>
                <th className="py-3.5 px-4">{kn ? 'ದಿನಾಂಕ ಮತ್ತು ಮೂಲ' : 'Date & Source'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-green-50/40 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-semibold text-gray-900">{kn ? item.commodityKn : item.commodity}</div>
                    <div className="text-xs text-gray-500">{item.variety} • {kn ? 'ಪ್ರತಿ' : 'per'} {kn ? item.unitKn : item.unit}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 font-medium text-gray-800">
                      <MapPin size={14} className="text-green-600" />
                      {kn ? item.marketKn : item.market}
                    </div>
                    <div className="text-xs text-gray-500">{item.district} {kn ? 'ಜಿಲ್ಲೆ' : 'District'}</div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-700">₹{item.minPrice.toLocaleString()}</td>
                  <td className="py-4 px-4 font-medium text-gray-700">₹{item.maxPrice.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-green-100 text-green-800 font-bold">
                      ₹{item.modalPrice.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar size={13} /> {item.date}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{item.source}</div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-500">
                    No matching market prices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
        <p>Prices are indicative daily APMC rates in INR. Verify with your local mandi before dispatch.</p>
        <a
          href="https://agmarknet.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-green-700 font-medium hover:underline"
        >
          Official Agmarknet Portal <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
