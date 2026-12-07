/*
# Harden profile creation and seed sample data

1. Security hardening
- New signups could previously insert a profile with role='admin' (the INSERT policy only
  checked auth.uid() = id). Replaced with a trigger: every new auth user gets a profile
  with role='customer' by default; role can only be set to 'farmer' or 'customer' by the
  user themselves. Only a database administrator can change someone to 'admin' (done via
  SQL console / service role — not through the app).
- Added trigger `handle_new_user` (SECURITY DEFINER) on auth.users after insert.
- Tightened grants: profiles INSERT allowed only on non-role columns (role has a safe
  default); UPDATE only on profile columns (role, is_active not user-editable).

2. New view
- `public_farmer_profiles` (security_invoker): public directory of active farmers who
  consented (show_contact = true). Exposes id, full_name, farm_name, location, phone, email.

3. Seed data
- Sample Karnataka markets (Bengaluru, Mysuru, Hubballi, Mandya) in `markets`.
- Sample commodity prices in `market_prices` (referenced by stable commodity name).

4. Notes
- To promote an admin: in Supabase SQL editor run
  UPDATE public.profiles SET role='admin' WHERE email='you@example.com';
*/

-- Trigger function: create a profile for every new auth user, role forced to 'customer'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role, full_name, phone, location, farm_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    'customer',
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'New User'),
    NULLIF(NEW.raw_user_meta_data->>'phone', ''),
    NULLIF(NEW.raw_user_meta_data->>'location', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Farmer role assignment at signup: allow role IN ('farmer','customer') on own insert.
-- The trigger already inserts a default row, so signups rarely need this, but it keeps
-- explicit inserts safe (admin self-assignment is impossible: role <> 'admin').
DROP POLICY IF EXISTS "users_insert_own_profile" ON public.profiles;
CREATE POLICY "users_insert_own_profile" ON public.profiles
FOR INSERT TO anon, authenticated
WITH CHECK (auth.uid() = id AND role IN ('farmer', 'customer'));

-- Column-restricted grants: users cannot write role / is_active / email
REVOKE INSERT, UPDATE ON public.profiles FROM anon, authenticated;
GRANT INSERT (id, full_name, phone, location, farm_name, show_contact) ON public.profiles TO anon, authenticated;
GRANT UPDATE (full_name, phone, location, farm_name, show_contact) ON public.profiles TO authenticated;

-- Consent-gated public farmer directory (security_invoker so RLS still applies)
DROP VIEW IF EXISTS public.public_farmer_profiles;
CREATE VIEW public.public_farmer_profiles
WITH (security_invoker = true) AS
SELECT id, full_name, farm_name, location, phone, email
FROM public.profiles
WHERE role = 'farmer' AND is_active AND show_contact;

GRANT SELECT ON public.public_farmer_profiles TO anon, authenticated;

-- Seed: sample markets
INSERT INTO public.markets (name, location, district, schedule_text, description)
SELECT * FROM (VALUES
  ('Ryathu Sandha Market', 'Rajaji Nagar, Bengaluru', 'Bengaluru Urban', 'Every Sunday, 6:00 AM - 2:00 PM', 'Large weekend market with direct farmer stalls for vegetables, fruits and grains.'),
  ('Mysuru Farmers Market', 'Devaraja Market Area, Mysuru', 'Mysuru', 'Daily, 5:30 AM - 11:00 AM', 'Historic market where nearby farmers sell fresh produce directly every morning.'),
  ('Hubballi Krishi Mandi', 'Gokul Road, Hubballi', 'Dharwad', 'Monday to Saturday, 6:00 AM - 1:00 PM', 'Agricultural produce market committee yard with wholesale and retail farmer stalls.'),
  ('Mandya Raitha Santhe', 'Bannur Road, Mandya', 'Mandya', 'Tuesday and Friday, 6:00 AM - 12:00 PM', 'Twice-weekly santhe focused on sugarcane-growing region vegetables and greens.')
) AS seed(name, location, district, schedule_text, description)
WHERE NOT EXISTS (SELECT 1 FROM public.markets WHERE name = seed.name);

-- Seed: sample market prices (idempotent by commodity + market_name + date)
INSERT INTO public.market_prices (commodity, unit, min_price, max_price, avg_price, market_name, price_date)
SELECT * FROM (VALUES
  ('Tomato', '₹/kg', 12.00, 28.00, 20.00, 'Bengaluru APMC', CURRENT_DATE),
  ('Onion', '₹/kg', 15.00, 32.00, 24.00, 'Bengaluru APMC', CURRENT_DATE),
  ('Potato', '₹/kg', 14.00, 26.00, 20.00, 'Bengaluru APMC', CURRENT_DATE),
  ('Carrot', '₹/kg', 20.00, 40.00, 30.00, 'Bengaluru APMC', CURRENT_DATE),
  ('Beans', '₹/kg', 30.00, 55.00, 42.00, 'Bengaluru APMC', CURRENT_DATE),
  ('Cauliflower', '₹/kg', 18.00, 35.00, 26.00, 'Bengaluru APMC', CURRENT_DATE)
) AS seed(commodity, unit, min_price, max_price, avg_price, market_name, price_date)
WHERE NOT EXISTS (
  SELECT 1 FROM public.market_prices
  WHERE commodity = seed.commodity AND market_name = seed.market_name AND price_date = seed.price_date
);
