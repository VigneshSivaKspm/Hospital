import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

/**
 * Image component with explicit fallback state so no broken image ever appears.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  objectPosition = 'center center',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8F2F8] text-[#123B55] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-9 w-9 text-[#159D96] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#71818A] max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
