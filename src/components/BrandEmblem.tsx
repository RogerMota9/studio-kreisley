interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandEmblem({ size = 'md', className = '' }: BrandEmblemProps) {
  const dimensions =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-14 w-14'
        : 'h-11 w-11';

  const iconDimensions =
    size === 'sm'
      ? 'h-5 w-5'
      : size === 'lg'
        ? 'h-7 w-7'
        : 'h-6 w-6';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-tl-[6px] rounded-tr-full rounded-br-full rounded-bl-full bg-gradient-to-br from-[#C2477A] to-[#4A1830] shadow-md shadow-[#4A1830]/25 ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* Top-left subtle specular highlight */}
      <span className="pointer-events-none absolute inset-0 rounded-tl-[6px] rounded-tr-full rounded-br-full rounded-bl-full bg-[radial-gradient(circle_at_22%_20%,rgba(255,255,255,0.34),transparent_58%)]" />
      {/* Thin translucent white inner contour */}
      <span className="pointer-events-none absolute inset-[3px] rounded-tl-[4px] rounded-tr-full rounded-br-full rounded-bl-full border border-white/30" />

      {/* Minimalist white stroke icon representing eyebrow beauty & aesthetics */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`relative text-white ${iconDimensions}`}
      >
        {/* Sculpted brow arch */}
        <path d="M4.2 10.6C7.6 6.8 13.4 6.5 19.6 10.2" />
        <path d="M5.4 11.7C8.4 8.7 13.1 8.4 18.2 10.9" opacity="0.7" />
        {/* Delicate eye contour below brow */}
        <path d="M6.2 15.2C8.9 13.4 13.8 13.4 16.8 15.2" />
        <circle cx="11.5" cy="15.3" r="1.15" />
      </svg>
    </span>
  );
}

interface BrandLockupProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

export function BrandLockup({ variant = 'light', showSubtitle = true }: BrandLockupProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#16181d]';

  return (
    <div className="inline-flex items-center gap-3">
      <BrandEmblem size="md" />
      <div className="flex flex-col leading-none">
        <span className={`text-base font-bold tracking-tight ${titleColor}`}>
          Studio Kreisley Sobrancelhas
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C2477A]">
            Clínica de estética
          </span>
        )}
      </div>
    </div>
  );
}
