import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#21201C] text-[#E8E0D2] p-8 border border-[#A58A61]/20 ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#A58A61] mb-3 opacity-80" strokeWidth={1.25} />
        <p className="font-serif text-lg tracking-wide text-center text-[#E8E0D2]">
          {fallbackTitle || 'Hotel Emperio Grand'}
        </p>
        <p className="text-xs text-[#786B5D] mt-1 text-center">Lucknow · Hospitality Preview</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#21201C] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
