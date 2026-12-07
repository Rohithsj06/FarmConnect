import { Link } from '@/lib/router';
import { Sprout, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-600 text-white">
              <Sprout size={18} />
            </span>
            <span className="font-bold text-white text-lg">
              FarmConnect
            </span>
          </div>

          <p className="text-sm leading-relaxed text-gray-400">
            {t('footer.about')}
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">
            {t('footer.quickLinks')}
          </h3>

          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/products" className="hover:text-green-400 transition-colors">
                {t('nav.products')}
              </Link>
            </li>

            <li>
              <Link to="/markets" className="hover:text-green-400 transition-colors">
                {t('nav.markets')}
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-green-400 transition-colors">
                {t('nav.about')}
              </Link>
            </li>

            <li>
              <Link to="/help" className="hover:text-green-400 transition-colors">
                {t('nav.help')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">
            {t('footer.contactInfo')}
          </h3>

          <ul className="space-y-3 text-sm text-gray-400">

            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-green-500 shrink-0 mt-1" />
              <span>
                Department of Agriculture,
                <br />
                Acharya Farming,
                <br />
                Bengaluru, Karnataka, India.
              </span>
            </li>

            <li className="flex items-center gap-2">
              <Mail size={15} className="text-green-500 shrink-0" />
              <span className="break-all">
                info@acharyafarmconnect.com
              </span>
            </li>

            <li className="flex items-center gap-2">
              <Phone size={15} className="text-green-500 shrink-0" />
              <a
                href="tel:+917353663607"
                className="hover:text-green-400 transition-colors"
              >
                +91 73536 63607
              </a>
            </li>

          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} FarmConnect. {t('footer.rights')}
      </div>
    </footer>
  );
}