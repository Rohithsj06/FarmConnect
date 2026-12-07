import { useEffect, useState } from 'react';

export const FALLBACK_PRODUCT_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#eef7ee"/>
      <g fill="none" stroke="#86c98a" stroke-width="10" stroke-linecap="round">
        <path d="M120 200 Q200 80 280 200"/>
        <line x1="200" y1="150" x2="200" y2="220"/>
        <path d="M200 175 Q160 165 150 130 Q190 135 200 175"/>
        <path d="M200 160 Q240 150 250 115 Q210 120 200 160"/>
      </g>
      <text x="200" y="258" font-family="Arial, sans-serif" font-size="20" fill="#6b8f6e" text-anchor="middle">FarmConnect</text>
    </svg>`
  );

/** Product image that falls back to a placeholder when the URL is missing or fails to load. */
export function ProductImage({ src, alt, className }: { src: string | null; alt: string; className?: string }) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  const effectiveSrc = !src || errored ? FALLBACK_PRODUCT_IMG : src;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setErrored(true)}
    />
  );
}
