'use client';

export default function Logo({ className = '', wordmark = true }: { className?: string; wordmark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="44" height="32" viewBox="0 0 88 64" fill="none" aria-label="BooJoo Studios">
        <defs>
          <linearGradient id="logoG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7C56F5" />
            <stop offset="1" stopColor="#E0B26A" />
          </linearGradient>
        </defs>
        <path
          d="M14 36 Q14 12 30 12 Q46 12 46 36 Q46 52 30 52 Q14 52 14 36 Z"
          stroke="url(#logoG)"
          strokeWidth="2.6"
          fill="none"
        />
        <path
          d="M46 36 Q46 12 62 12 Q78 12 78 36 Q78 52 62 52 Q46 52 46 36 Z"
          stroke="url(#logoG)"
          strokeWidth="2.6"
          fill="none"
        />
        <circle cx="28" cy="32" r="3.2" fill="#15101F" />
        <circle cx="60" cy="32" r="3.2" fill="#15101F" />
      </svg>
      {wordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-[20px] tracking-[-0.02em] text-ink-900">BooJoo</span>
          <span className="text-[9px] tracking-[0.42em] text-ink-500 font-sans mt-1">STUDIOS</span>
        </div>
      )}
    </div>
  );
}
