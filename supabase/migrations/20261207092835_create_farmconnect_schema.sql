/*
# FarmConnect schema: profiles, products, markets, market_prices, contact_messages

1. Purpose
- FarmConnect connects local farmers directly with customers.
- Farmers list produce (name, image, price per kg, quantity, location).
- Customers browse/search products. Admins manage users, products, markets and prices.

2. New Tables
- `profiles` — one row per auth user. role: 'farmer' | 'customer' | 'admin'.
  Fields: full_name, phone, location, farm_name, show_contact (consent toggle), is_active.
- `products` — farmer listings. name, image_url, price_per_kg, quantity_kg, location,
  description, category, is_available. Owner: farmer_id -> profiles.id.
- `markets` — local market info. name, location, district, schedule_text, description, is_active.
- `market_prices` — daily commodity price rows. commodity, unit, min_price, max_price,
  avg_price, market_name, price_date.
- `contact_messages` — messages from the Contact Us page (no auth required to send).
  sender_name, sender_email, subject, message, is_read.

3. Security
- RLS enabled on every table.
- profiles: users read/update only their own row; admins read/update all. New users insert
  their own profile at signup.
- products: public read; farmers write only their own rows; admins full control.
- markets / market_prices: public read; admins write.
- contact_messages: anyone may insert (public contact form); admins read/update.
- Explicit grants to anon + authenticated.
- Role helpers: is_admin() and is_farmer() (SECURITY DEFINER, authenticated only).
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY DEFAULT auth.uid(),
  email text NOT NULL,
  role text NOT NULL DEFAULT 'customer' CHECK (role IN ('farmer', 'customer', 'admin')),
  full_name text NOT NULL,
  phone text,
  location text,
  farm_name text,
  show_contact boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text NOT NULL DEFAULT 'Vegetables',
  description text,
  image_url text,
  price_per_kg numeric(10,2) NOT NULL CHECK (price_per_kg >= 0),
  quantity_kg numeric(10,2) NOT NULL DEFAULT 0 CHECK (quantity_kg >= 0),
  location text,
  is_available boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.markets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  district text,
  schedule_text text,
  description text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.market_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  commodity text NOT NULL,
  unit text NOT NULL DEFAULT '₹/kg',
  min_price numeric(10,2),
  max_price numeric(10,2),
  avg_price numeric(10,2),
  market_name text,
  price_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  subject text,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.markets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.market_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.markets TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.market_prices TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_messages TO anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_products_farmer ON public.products(farmer_id);
CREATE INDEX IF NOT EXISTS idx_products_name ON public.products(name);
CREATE INDEX IF NOT EXISTS idx_market_prices_date ON public.market_prices(price_date);

-- helper: is current user an admin?
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin' AND is_active
  );
$$;

-- helper: is current user an active farmer?
CREATE OR REPLACE FUNCTION public.is_farmer()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'farmer' AND is_active
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.is_farmer() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_farmer() TO authenticated;

-- profiles policies
DROP POLICY IF EXISTS "users_insert_own_profile" ON public.profiles;
CREATE POLICY "users_insert_own_profile" ON public.profiles
FOR INSERT TO anon, authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "users_read_own_profile" ON public.profiles;
CREATE POLICY "users_read_own_profile" ON public.profiles
FOR SELECT TO authenticated
USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "users_update_own_profile" ON public.profiles;
CREATE POLICY "users_update_own_profile" ON public.profiles
FOR UPDATE TO authenticated
USING (auth.uid() = id OR public.is_admin())
WITH CHECK (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "users_delete_own_profile" ON public.profiles;
CREATE POLICY "users_delete_own_profile" ON public.profiles
FOR DELETE TO authenticated
USING (auth.uid() = id OR public.is_admin());

-- products: public read; farmer owns own rows; admin full
DROP POLICY IF EXISTS "products_public_read" ON public.products;
CREATE POLICY "products_public_read" ON public.products
FOR SELECT TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "products_farmer_insert_own" ON public.products;
CREATE POLICY "products_farmer_insert_own" ON public.products
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = farmer_id AND public.is_farmer());

DROP POLICY IF EXISTS "products_farmer_update_own" ON public.products;
CREATE POLICY "products_farmer_update_own" ON public.products
FOR UPDATE TO authenticated
USING (auth.uid() = farmer_id)
WITH CHECK (auth.uid() = farmer_id);

DROP POLICY IF EXISTS "products_farmer_delete_own" ON public.products;
CREATE POLICY "products_farmer_delete_own" ON public.products
FOR DELETE TO authenticated
USING (auth.uid() = farmer_id OR public.is_admin());

-- markets: public read, admin write
DROP POLICY IF EXISTS "markets_public_read" ON public.markets;
CREATE POLICY "markets_public_read" ON public.markets
FOR SELECT TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "markets_admin_insert" ON public.markets;
CREATE POLICY "markets_admin_insert" ON public.markets
FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "markets_admin_update" ON public.markets;
CREATE POLICY "markets_admin_update" ON public.markets
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "markets_admin_delete" ON public.markets;
CREATE POLICY "markets_admin_delete" ON public.markets
FOR DELETE TO authenticated
USING (public.is_admin());

-- market prices: public read, admin write
DROP POLICY IF EXISTS "market_prices_public_read" ON public.market_prices;
CREATE POLICY "market_prices_public_read" ON public.market_prices
FOR SELECT TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "market_prices_admin_insert" ON public.market_prices;
CREATE POLICY "market_prices_admin_insert" ON public.market_prices
FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "market_prices_admin_update" ON public.market_prices;
CREATE POLICY "market_prices_admin_update" ON public.market_prices
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "market_prices_admin_delete" ON public.market_prices;
CREATE POLICY "market_prices_admin_delete" ON public.market_prices
FOR DELETE TO authenticated
USING (public.is_admin());

-- contact messages: public can send, admin reads/manages
DROP POLICY IF EXISTS "contact_messages_public_insert" ON public.contact_messages;
CREATE POLICY "contact_messages_public_insert" ON public.contact_messages
FOR INSERT TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "contact_messages_admin_read" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_read" ON public.contact_messages
FOR SELECT TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_update" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_update" ON public.contact_messages
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_delete" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_delete" ON public.contact_messages
FOR DELETE TO authenticated
USING (public.is_admin());
