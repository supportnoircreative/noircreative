/* Grid Space logo: the red isometric "G" mark beside the name set in the
   display face. Height comes from `className` (the mark fills it); the name's
   size comes from `textClassName`. Decorative only: the wrapping link carries
   the accessible name. */
export function LogoWordmark({ className = "", textClassName = "text-[22px]" }) {
  return (
    <span className={`inline-flex items-center gap-[0.55em] ${className}`} aria-hidden="true">
      <svg viewBox="665 430 676 1142" className="h-full w-auto flex-none">
        <path fill="var(--lime)" d="M1072 430 1341 584V789L979 579 977 1195 840 1117 839 1313 1106 1480 936 1572 667 1415 665 669ZM1150 878 1341 990V1336L1150 1452Z" />
      </svg>
      <span
        className={`whitespace-nowrap font-display font-bold leading-none tracking-[-0.02em] text-text-1 ${textClassName}`}
      >
        Grid Space
      </span>
    </span>
  );
}
