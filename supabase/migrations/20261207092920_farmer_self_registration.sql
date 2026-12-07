/*
# Allow farmer self-registration via signup metadata

1. Changes
- `handle_new_user()` trigger function updated: reads role from raw_user_meta_data but
  only accepts 'farmer' or 'customer' (anything else -> 'customer'). Admin can never be
  self-assigned; promoting an admin stays a DBA action in the SQL editor.
- full_name / phone / location read from signup metadata so the profile is complete
  immediately after signup (no second insert needed, no conflict).

2. Security
- Function remains SECURITY DEFINER with fixed search_path.
- Untrusted signup metadata is sanitized with NULLIF/COALESCE before insert.
*/

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  requested_role text;
BEGIN
  requested_role := NEW.raw_user_meta_data->>'role';
  INSERT INTO public.profiles (id, email, role, full_name, phone, location, farm_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    CASE WHEN requested_role IN ('farmer', 'customer') THEN requested_role ELSE 'customer' END,
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'full_name', ''), 'New User'),
    NULLIF(NEW.raw_user_meta_data->>'phone', ''),
    NULLIF(NEW.raw_user_meta_data->>'location', ''),
    NULLIF(NEW.raw_user_meta_data->>'farm_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
