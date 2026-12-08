import { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from '@/lib/router';
import { useApp } from '@/lib/AppContext';

export interface FavouriteItem {
  id: string;
  name: string;
  price: number;
  unit?: string;
  location?: string;
  farmerName?: string;
}

const STORAGE_KEY = 'farmconnect_favourites';

export function getFavourites(): FavouriteItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavourite(item: FavouriteItem): FavouriteItem[] {
  const current = getFavourites();
  const exists = current.some((f) => f.id === item.id);
  const next = exists ? current.filter((f) => f.id !== item.id) : [...current, item];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function FavouritesPage() {
  const { lang } = useApp();
  const kn = lang === 'kn';
  const [items, setItems] = useState<FavouriteItem[]>([]);

  useEffect(() => {
    setItems(getFavourites());
  }, []);

  function remove(id: string) {
    const next = items.filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setItems(next);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 mb-2">
          <Heart size={14} /> {kn ? 'ಉಳಿಸಿದ ಉತ್ಪನ್ನಗಳು' : 'Saved Items'}
        </span>
        <h1 className="text-3xl font-bold text-gray-900">
          {kn ? 'ನಿಮ್ಮ ನೆಚ್ಚಿನ ಉತ್ಪನ್ನಗಳು' : 'Your Favourite Products'}
        </h1>
        <p className="text-gray-600 mt-1">
          {kn ? 'ನೀವು ಉಳಿಸಿದ ಕೃಷಿ ಉತ್ಪನ್ನಗಳನ್ನು ಇಲ್ಲಿ ತ್ವರಿತವಾಗಿ ವೀಕ್ಷಿಸಿ.' : 'Quickly access farm produce you saved for later.'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <Heart size={40} className="mx-auto text-gray-300 mb-3" />
          <h2 className="text-lg font-semibold text-gray-800">No favourites yet</h2>
          <p className="text-gray-500 text-sm mt-1 mb-5">Browse products and tap the heart icon to save them here.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700"
          >
            <ShoppingBag size={18} /> Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                {item.farmerName && <p className="text-xs text-gray-500 mt-0.5">Farmer: {item.farmerName}</p>}
                {item.location && <p className="text-xs text-gray-500">Location: {item.location}</p>}
                <div className="text-xl font-bold text-green-700 mt-3">
                  ₹{item.price}{item.unit ? ` / ${item.unit}` : ''}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <Link to={`/products/${item.id}`} className="text-sm font-semibold text-green-700 hover:underline">
                  View Details
                </Link>
                <button
                  onClick={() => remove(item.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
