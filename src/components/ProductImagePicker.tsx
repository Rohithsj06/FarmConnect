import { useRef, useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { UploadCloud, X, LoaderCircle, ImageIcon, AlertCircle } from 'lucide-react';

interface ProductImagePickerProps {
  farmerId: string;
  imageUrl: string;
  onChange: (url: string) => void;
  inputCls: string;
  labelCls: string;
  urlLabel: string;
}

const MAX_SIZE_MB = 5;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'];

export function ProductImagePicker({ farmerId, imageUrl, onChange, inputCls, labelCls, urlLabel }: ProductImagePickerProps) {
  const { t } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>(imageUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);

    if (!ALLOWED.includes(file.type)) {
      setError('Please choose a JPG, PNG, WebP or GIF image.');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Image is too large. Maximum size is ${MAX_SIZE_MB} MB.`);
      return;
    }

    setUploading(true);
    try {
      const { uploadProductImage } = await import('@/lib/imageUpload');
      const url = await uploadProductImage(file, farmerId);
      setPreview(url);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  function clearImage() {
    setPreview('');
    onChange('');
    if (fileRef.current) fileRef.current.value = '';
    if (cameraRef.current) cameraRef.current.value = '';
  }

  return (
    <div>
      <label className={labelCls}>{t('farmer.image')}</label>

      {preview ? (
        <div className="relative mb-3 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
          <img src={preview} alt="Product preview" className="h-44 w-full object-cover" />
          <button
            type="button"
            onClick={clearImage}
            className="absolute top-2 right-2 rounded-full bg-white/95 p-1.5 text-gray-600 shadow hover:bg-white hover:text-red-600 transition"
            title={t('farmer.removeImage')}
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <div className="mb-3 flex flex-col gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-green-700 transition"
            >
              <UploadCloud size={15} /> {t('farmer.uploadImage')}
            </button>
            <button
              type="button"
              onClick={() => cameraRef.current?.click()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-2.5 text-xs font-semibold text-green-800 hover:bg-green-100 transition sm:hidden"
            >
              <ImageIcon size={15} /> {t('farmer.takePhoto')}
            </button>
          </div>
          <p className="text-[11px] text-gray-400">{t('farmer.imageHint')}</p>
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept={ALLOWED.join(',')}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {uploading && (
        <p className="mb-3 flex items-center gap-2 text-xs font-medium text-green-700">
          <LoaderCircle size={13} className="animate-spin" /> {t('farmer.uploading')}
        </p>
      )}
      {error && (
        <p className="mb-3 flex items-center gap-1.5 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          <AlertCircle size={13} /> {error}
        </p>
      )}

      <div>
        <label className={labelCls}>{urlLabel}</label>
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => {
            setPreview(e.target.value);
            onChange(e.target.value);
          }}
          className={inputCls}
          placeholder="https://..."
        />
      </div>
    </div>
  );
}
