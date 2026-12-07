/*
# Admin-only function to activate/suspend user accounts

1. New Function
- `admin_set_active(p_user_id uuid, p_active boolean)` — SECURITY DEFINER.
- Checks that the caller is an admin (via is_admin()); raises an exception otherwise.
- Updates profiles.is_active without granting the authenticated role write access to
  the is_active column (users must not be able to toggle their own account state).

2. Security
- EXECUTE revoked from PUBLIC and anon; granted to authenticated only.
- The role check inside the function is the enforcement point; RLS on profiles stays.
*/

CREATE OR REPLACE FUNCTION public.admin_set_active(p_user_id uuid, p_active boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'admin only';
  END IF;
  UPDATE public.profiles SET is_active = p_active WHERE id = p_user_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_set_active(uuid, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_set_active(uuid, boolean) TO authenticated;
