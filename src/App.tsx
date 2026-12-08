
import { AppProvider, useApp } from '@/lib/AppContext';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { RouterProvider, useRouter } from '@/lib/router';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { ProductDetailsPage } from '@/pages/ProductDetailsPage';
import { MarketsPage } from '@/pages/MarketsPage';
import { FarmersPage } from '@/pages/FarmersPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HelpPage } from '@/pages/HelpPage';
import { MarketPricesPage } from '@/pages/MarketPricesPage';
import { WeatherPage } from '@/pages/WeatherPage';
import { GovtSchemesPage } from '@/pages/GovtSchemesPage';
import { CropCalendarPage } from '@/pages/CropCalendarPage';
import { FavouritesPage } from '@/pages/FavouritesPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { FarmerDashboard } from '@/pages/FarmerDashboard';
import { AdminDashboard } from '@/pages/AdminDashboard';
import { LoaderCircle } from 'lucide-react';

function Routes() {
  const { path } = useRouter();
  const { profile, loading } = useAuth();
  const { t } = useApp();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 text-gray-500">
        <LoaderCircle size={22} className="animate-spin text-green-600" />
        {t('common.loading')}
      </div>
    );
  }

  function renderDashboard() {
    if (!profile) return <LoginPage />;

    if (profile.role === 'admin') {
      return <AdminDashboard />;
    }

    if (profile.role === 'farmer') {
      return <FarmerDashboard />;
    }

    if (profile.role === 'customer') {
      return <ProductsPage />;
    }

    return <HomePage />;
  }

  switch (path) {
    case '/':
      return <HomePage />;

    case '/products':
      return <ProductsPage />;

    case '/markets':
      return <MarketsPage />;

    case '/farmers':
      return <FarmersPage />;

    case '/about':
      return <AboutPage />;

    case '/contact':
      return <ContactPage />;

    case '/help':
      return <HelpPage />;

    case '/market-prices':
      return <MarketPricesPage />;

    case '/weather':
      return <WeatherPage />;

    case '/govt-schemes':
      return <GovtSchemesPage />;

    case '/crop-calendar':
      return <CropCalendarPage />;

    case '/favourites':
      return <FavouritesPage />;

    case '/login':
      return profile ? renderDashboard() : <LoginPage />;

    case '/register':
      return profile ? <HomePage /> : <RegisterPage />;

    case '/dashboard':
      return renderDashboard();

    case '/admin':
      return profile?.role === 'admin'
        ? <AdminDashboard />
        : <HomePage />;

    default:
      if (path.startsWith('/product/')) {
        return (
          <ProductDetailsPage
            productId={path.slice('/product/'.length)}
          />
        );
      }

      return <HomePage />;
  }
}

function Shell() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">
        <Routes />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </RouterProvider>
    </AppProvider>
  );
}
