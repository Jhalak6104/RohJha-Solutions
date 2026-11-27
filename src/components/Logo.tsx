type LogoProps = { className?: string; showText?: boolean };

/** RoJha Solutions mark: "R/J" monogram with a red slash, recreated from the brand flyer. */
export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <text
        x="2"
        y="52"
        fill="currentColor"
        fontFamily="var(--font-sora), system-ui, sans-serif"
        fontWeight="800"
        fontSize="54"
      >
        R
      </text>
      <path d="M52 8 L40 58" stroke="#ff1f1f" strokeWidth="7" strokeLinecap="round" />
      <text
        x="56"
        y="52"
        fill="currentColor"
        fontFamily="var(--font-sora), system-ui, sans-serif"
        fontWeight="800"
        fontSize="54"
      >
        J
      </text>
    </svg>
  );
}

export function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 text-white ${className}`}>
      <LogoMark />
      {showText && (
        <>
          <span className="h-9 w-px bg-white/25" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight">RoJha</span>
            <span className="mt-1 text-[0.6rem] font-medium tracking-[0.35em] text-white/70">
              SOLUTIONS
            </span>
          </span>
        </>
      )}
    </span>
  );
}
