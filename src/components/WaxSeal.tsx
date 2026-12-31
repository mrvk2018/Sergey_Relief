export function WaxSeal({
  label,
  variant = "gold",
  size = 56,
}: {
  label: string;
  variant?: "gold" | "burgundy";
  size?: number;
}) {
  const fill = variant === "gold" ? "#C8A252" : "#6B2D3C";
  const rim = variant === "gold" ? "#9A7A3A" : "#4A1F28";

  return (
    <div className="wax-seal flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
        <defs>
          <radialGradient id={`seal-${variant}`} cx="40%" cy="35%">
            <stop offset="0%" stopColor={fill} stopOpacity={1} />
            <stop offset="100%" stopColor={rim} />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill={`url(#seal-${variant})`} />
        {[...Array(12)].map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const x1 = 32 + Math.cos(a) * 22;
          const y1 = 32 + Math.sin(a) * 22;
          const x2 = 32 + Math.cos(a) * 30;
          const y2 = 32 + Math.sin(a) * 30;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={rim}
              strokeWidth="2"
            />
          );
        })}
        <circle cx="32" cy="32" r="18" fill="none" stroke={rim} strokeWidth="1.5" opacity={0.6} />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fontSize="7"
          fill="#1a1208"
          fontWeight="bold"
          opacity={0.85}
        >
          ★
        </text>
      </svg>
      <span className="max-w-[88px] text-center text-[10px] font-medium leading-tight text-[#C8A252] theme-spa:text-[#E8D4A8]">
        {label}
      </span>
    </div>
  );
}