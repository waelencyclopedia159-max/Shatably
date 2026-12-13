/**
 * Illustrated living room used as the hero background.
 * To use a real photograph instead, put it at public/images/hero-interior.jpg and
 * replace this component in Hero.tsx with next/image (fill, priority, object-cover).
 */
export function InteriorScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMinYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="is-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EADA" />
          <stop offset="1" stopColor="#E3D3B6" />
        </linearGradient>
        <linearGradient id="is-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9AE82" />
          <stop offset="1" stopColor="#A98F63" />
        </linearGradient>
        <linearGradient id="is-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4D2" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFF4D2" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="is-glow">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* room shell */}
      <rect width="1200" height="500" fill="url(#is-wall)" />
      <rect y="486" width="1200" height="14" fill="#D3BF9B" />
      <rect y="500" width="1200" height="220" fill="url(#is-floor)" />
      <g stroke="#7B6544" strokeOpacity=".25">
        <path d="M0 548H1200M0 606H1200M0 668H1200" />
        <path d="M180 500v48M520 500v48M860 500v48M60 548v58M400 548v58M740 548v58M1080 548v58M240 606v62M600 606v62M960 606v62" />
      </g>

      {/* arched window and sunlight */}
      <polygon points="120,500 340,500 760,720 -140,720" fill="url(#is-sun)" opacity=".6" />
      <path d="M110 450V220a120 120 0 0 1 240 0V450z" fill="#FFF3D4" stroke="#8C7650" strokeWidth="10" />
      <path d="M230 100V450M110 300H350" stroke="#8C7650" strokeWidth="6" />
      <circle cx="230" cy="260" r="210" fill="url(#is-glow)" opacity=".5" />

      {/* wall art */}
      <rect x="470" y="150" width="150" height="210" rx="6" fill="#1E1D1B" />
      <rect x="482" y="162" width="126" height="186" fill="#E9DBC0" />
      <circle cx="545" cy="235" r="38" fill="#B8893A" />
      <path d="M482 348V300q30-34 62-8t64-20v76z" fill="#C9B38A" />
      <rect x="650" y="210" width="90" height="120" rx="5" fill="#B8893A" />
      <rect x="660" y="220" width="70" height="100" fill="#F5EEE1" />
      <path d="M672 300l20-48 18 30 12-18 18 36z" fill="#2B2926" opacity=".85" />

      {/* pendant light */}
      <path d="M700 0v110" stroke="#1E1D1B" strokeWidth="3" />
      <path d="M650 160a50 50 0 0 1 100 0z" fill="#1E1D1B" />
      <circle cx="700" cy="168" r="70" fill="url(#is-glow)" />

      {/* rug and coffee table */}
      <ellipse cx="660" cy="626" rx="320" ry="58" fill="#E8D9BB" />
      <ellipse cx="660" cy="626" rx="270" ry="44" fill="none" stroke="#B8893A" strokeOpacity=".55" strokeWidth="3" />
      <ellipse cx="660" cy="598" rx="92" ry="17" fill="#1E1D1B" />
      <path d="M600 604l-8 30M720 604l8 30" stroke="#1E1D1B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="640" cy="586" r="9" fill="#B8893A" />

      {/* sofa */}
      <rect x="440" y="372" width="440" height="116" rx="34" fill="#2B2926" />
      <rect x="418" y="446" width="484" height="76" rx="26" fill="#36332F" />
      <rect x="402" y="414" width="52" height="108" rx="22" fill="#2B2926" />
      <rect x="866" y="414" width="52" height="108" rx="22" fill="#2B2926" />
      <rect x="470" y="404" width="86" height="82" rx="20" fill="#B8893A" />
      <rect x="760" y="408" width="84" height="78" rx="20" fill="#E8D9BB" />
      <path d="M440 522v22M880 522v22" stroke="#1E1D1B" strokeWidth="8" strokeLinecap="round" />

      {/* floor lamp */}
      <ellipse cx="961" cy="548" rx="28" ry="7" fill="#2B2926" />
      <rect x="958" y="240" width="6" height="310" fill="#B8893A" />
      <circle cx="961" cy="214" r="96" fill="url(#is-glow)" />
      <path d="M916 252L1006 252L984 186L938 186z" fill="#F7EBCF" stroke="#B8893A" strokeWidth="3" />

      {/* plant */}
      <g transform="translate(1068 520)">
        <ellipse cx="0" cy="-70" rx="15" ry="62" fill="#6F7F5A" transform="rotate(-30)" />
        <ellipse cx="0" cy="-74" rx="16" ry="66" fill="#5C6B49" />
        <ellipse cx="0" cy="-70" rx="15" ry="60" fill="#7F8F66" transform="rotate(30)" />
        <path d="M-36 0L36 0L27 72L-27 72z" fill="#2B2926" />
      </g>
    </svg>
  );
}
