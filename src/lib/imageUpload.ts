import { supabase } from './supabase';

const BUCKET = 'product-images';
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'];

export class UploadError extends Error {}

export async function uploadProductImage(file: File, farmerId: string): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new UploadError('Please choose a JPG, PNG, WebP or GIF image.');
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new UploadError('Image is too large. Maximum size is 5 MB.');
  }
  if (!farmerId) {
    throw new UploadError('You must be signed in as a farmer to upload images.');
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${farmerId}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw new UploadError(error.message);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  if (!data?.publicUrl) throw new UploadError('Could not get the image address after upload.');
  return data.publicUrl;
}
