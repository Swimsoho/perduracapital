import { useState, type ReactNode } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  fallbackIcon?: ReactNode;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  fallbackIcon,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-sm border border-[#D8D1C5] bg-gradient-to-br from-[#2A3B4C] to-[#192736] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#EFECE6]">
            {fallbackIcon}
            <span className="font-editorial text-lg font-medium mt-2">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="text-xs font-editorial italic text-[#526071] mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
