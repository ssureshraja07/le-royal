import { useState } from 'react';

/**
 * Renders /images/<name> from public/images with LCP-friendly priority handling
 * and a styled brand-gradient fallback if an image fails to load.
 */
export default function Img({
  name,
  alt = '',
  className = '',
  priority = false,
  decorative = false,
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt || name}
        aria-hidden={decorative ? 'true' : undefined}
        className={`${className} bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-cream text-xs p-3 text-center`}
      >
        <span>{alt || name}</span>
      </div>
    );
  }

  return (
    <img
      src={`/images/${name}`}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? 'true' : undefined}
      loading={priority ? undefined : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      className={`${className} object-cover`}
      onError={() => setFailed(true)}
    />
  );
}
