export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pyrion-flame" x1="12" y1="42" x2="36" y2="6">
          <stop offset="0%" stopColor="#F2C66D" />
          <stop offset="55%" stopColor="#F2A65A" />
          <stop offset="100%" stopColor="#8A6BE8" />
        </linearGradient>
      </defs>
      <path
        d="M24 4c3.6 6.2 2.2 9.6.4 12.3-1.5 2.2-1.6 4.2.6 5.9 2.4-1 3.4-3 3.9-5.3 4.2 4 6.6 8.4 6.6 13 0 6.9-5.2 12.1-11.5 12.1S12.5 36.8 12.5 29.9c0-5.2 3.5-9.9 6.3-12.4.4 2.6 1.6 4.2 3.4 4.9-1.5-6.6-.6-13.2 1.8-18.4Z"
        fill="url(#pyrion-flame)"
      />
      <path
        d="M24 22.5c2.2 3.4 1.4 5.6.3 7.2-.9 1.3-1.6 2.4-.5 3.6 1.9-.8 2.9-2.5 3.3-4.4 2 2.2 3.1 4.6 3.1 6.8 0 3.9-2.8 6.8-6.2 6.8s-6.2-2.9-6.2-6.8c0-2.9 1.9-5.4 3.4-6.7.2 1.4.9 2.3 1.8 2.7-.8-3.9-.3-7.1 1-9.2Z"
        fill="#101019"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function LogoWordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <Logo size={28} />
      <span className="font-display text-lg font-semibold tracking-[0.18em] text-white">
        PYRION
      </span>
    </span>
  );
}
