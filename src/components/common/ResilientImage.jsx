import { useState } from 'react';
import { Shield } from 'lucide-react';

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'ApeLogix Advisory',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-navy-200 p-6 ${className}`}
      >
        <Shield className="w-10 h-10 text-navy-300 mb-3" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white/80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
