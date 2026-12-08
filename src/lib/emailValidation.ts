import { supabase, isSupabaseConfigured } from './supabase';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Known existing / demo email IDs for offline or local mode
export const EXISTING_EMAIL_IDS = new Set<string>([
  'admin@farmconnect.in',
  'farmer@farmconnect.in',
  'customer@farmconnect.in',
  'ramesh@farmconnect.in',
  'lakshmi@farmconnect.in',
]);

export async function isExistingEmail(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(normalized)) {
    return false;
  }

  if (EXISTING_EMAIL_IDS.has(normalized)) {
    return true;
  }

  if (isSupabaseConfigured) {
    try {
      const { data } = await supabase
        .from('profiles')
        .select('id')
        .ilike('email', normalized)
        .limit(1);
      if (data && data.length > 0) {
        return true;
      }
    } catch {
      // Fall through to false
    }
  }

  return false;
}
