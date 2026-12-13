const palettes = [
  ["#EADFC8", "#C9B38A", "#B8893A"],
  ["#F4EFE6", "#8C8173", "#1E1D1B"],
  ["#DCCFB6", "#A98F63", "#2E2B27"],
  ["#EFE6D6", "#B9A27A", "#C19A4B"],
  ["#E5D8C0", "#7B6F5E", "#B8893A"],
] as const;

/**
 * Generated room thumbnail standing in for a professional's portfolio photo.
 * Swap for next/image once real project photos are uploaded.
 */
export function PortfolioThumb({ seed, className }: { seed: number; className?: string }) {
  const [wall, floor, accent] = palettes[seed % palettes.length];
  const windowX = 24 + ((seed * 17) % 50);
  const sofaX = 118 - (seed % 3) * 10;
  return (
    <svg
      viewBox="0 0 200 125"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="200" height="125" fill={wall} />
      <rect y="88" width="200" height="37" fill={floor} />
      <rect x={windowX} y="16" width="46" height="54" rx="4" fill="#fff" opacity=".75" />
      <path d={`M${windowX + 23} 16v54M${windowX} 43h46`} stroke={floor} strokeWidth="2" />
      <rect x={sofaX} y="58" width="62" height="30" rx="9" fill={accent} />
      <rect x={sofaX - 6} y="64" width="12" height="24" rx="6" fill={accent} opacity=".8" />
      <rect x={sofaX + 56} y="64" width="12" height="24" rx="6" fill={accent} opacity=".8" />
      <circle cx={100 + seed * 6} cy="40" r="7" fill={accent} opacity=".35" />
      <path d="M0 88h200" stroke={accent} strokeWidth="2" opacity=".5" />
    </svg>
  );
}
