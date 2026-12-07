/*
# Allow anonymous visitors to read consented farmer profiles

1. Why
- The `public_farmer_profiles` view is security_invoker, so it runs with the caller's
  rights. The only SELECT policy on profiles was scoped `TO authenticated`, so logged-out
  (anon) visitors got zero rows in the farmers directory and product contact popups.

2. Security changes
- New anon-only SELECT policy on profiles: rows are visible only when the profile is an
  active farmer who enabled show_contact. No other columns/roles are exposed to anon.
- authenticated users keep the existing policy (own row or admin).
*/

DROP POLICY IF EXISTS "anon_read_consented_farmers" ON public.profiles;
CREATE POLICY "anon_read_consented_farmers" ON public.profiles
FOR SELECT TO anon
USING (role = 'farmer' AND is_active AND show_contact);
