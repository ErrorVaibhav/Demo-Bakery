import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

function BakeryIllustration({ title }: { title: string }) {
  const lower = title.toLowerCase();

  if (lower.includes('rye')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 text-primary" aria-hidden="true">
        <ellipse cx="60" cy="68" rx="40" ry="24" fill="#E6D5BE" stroke="currentColor" strokeWidth="1.6" />
        <path d="M22 68C26 48 42 40 60 40C78 40 94 48 98 68" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M40 48L50 64M58 44L66 62M76 48L82 64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="46" cy="54" r="1.4" fill="currentColor" />
        <circle cx="62" cy="51" r="1.4" fill="currentColor" />
        <circle cx="72" cy="57" r="1.4" fill="currentColor" />
        <circle cx="54" cy="60" r="1.4" fill="currentColor" />
        <circle cx="69" cy="48" r="1.4" fill="currentColor" />
        <line x1="20" y1="92" x2="100" y2="92" stroke="#CBB8A0" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (lower.includes('cardamom') || lower.includes('bun')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 text-primary" aria-hidden="true">
        <circle cx="60" cy="62" r="30" fill="#ECDCC7" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M40 52C48 40 72 40 80 54C86 64 78 82 60 82C46 82 38 72 44 60C48 52 60 48 68 54C74 58 72 68 62 70C54 72 52 64 56 60"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <ellipse cx="48" cy="46" rx="3" ry="1.8" transform="rotate(-24 48 46)" fill="#6C815C" opacity="0.75" />
        <ellipse cx="70" cy="44" rx="3" ry="1.8" transform="rotate(18 70 44)" fill="#6C815C" opacity="0.75" />
        <ellipse cx="78" cy="65" rx="2.6" ry="1.6" transform="rotate(40 78 65)" fill="#6C815C" opacity="0.75" />
        <circle cx="56" cy="54" r="1.4" fill="#FAF6F0" />
        <circle cx="65" cy="66" r="1.4" fill="#FAF6F0" />
        <line x1="22" y1="94" x2="98" y2="94" stroke="#CBB8A0" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (lower.includes('danish') || lower.includes('fig')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 text-primary" aria-hidden="true">
        <rect x="26" y="34" width="68" height="54" rx="14" transform="rotate(-4 60 61)" fill="#ECDCC7" stroke="currentColor" strokeWidth="1.6" />
        <rect x="34" y="42" width="52" height="38" rx="9" transform="rotate(-4 60 61)" fill="#FAF6F0" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="52" cy="60" r="12" fill="#7D4A58" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="52" cy="60" r="8" fill="#C4878E" opacity="0.7" />
        <circle cx="70" cy="63" r="10" fill="#6E3F4D" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="70" cy="63" r="6.5" fill="#B97B84" opacity="0.7" />
        <path d="M40 50C52 46 68 46 78 52" stroke="#D19A53" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      </svg>
    );
  }

  if (lower.includes('cookie')) {
    return (
      <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 text-primary" aria-hidden="true">
        <circle cx="60" cy="60" r="33" fill="#E3CCA9" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="60" cy="60" r="27" stroke="#C7A67D" strokeWidth="1" strokeDasharray="3 4" />
        <ellipse cx="47" cy="49" rx="5.5" ry="4" transform="rotate(-15 47 49)" fill="#3F2B23" />
        <ellipse cx="72" cy="52" rx="4.5" ry="3.5" transform="rotate(20 72 52)" fill="#3F2B23" />
        <ellipse cx="58" cy="68" rx="6" ry="4" transform="rotate(8 58 68)" fill="#3F2B23" />
        <ellipse cx="74" cy="72" rx="4" ry="3" transform="rotate(-10 74 72)" fill="#3F2B23" />
        <ellipse cx="42" cy="67" rx="3.5" ry="2.8" fill="#3F2B23" />
        <circle cx="58" cy="47" r="1.4" fill="#FAF6F0" />
        <circle cx="67" cy="61" r="1.4" fill="#FAF6F0" />
        <circle cx="49" cy="75" r="1.4" fill="#FAF6F0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 text-primary" aria-hidden="true">
      <path
        d="M26 76C26 52 44 36 68 36H78C90 36 98 46 98 58V76C98 82.6 92.6 88 86 88H38C31.4 88 26 82.6 26 76Z"
        fill="#ECDCC7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M46 50L54 66M64 50L72 66M80 52L86 64" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const label = fallbackTitle || alt;
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F7F1E7] via-[#F1E8DA] to-[#E6D9C5] px-6 py-4 text-center"
      >
        <BakeryIllustration title={label} />
        <span className="font-headline text-title-lg font-medium text-on-surface/85 text-balance leading-snug">
          {label}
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
