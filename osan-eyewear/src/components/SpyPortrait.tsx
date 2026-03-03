"use client";

interface SpyPortraitProps {
  color: "red" | "yellow" | "green";
  name: string;
}

const colorMap = {
  red: {
    skin: "#E8C4A0",
    hair: "#D4423A",
    suit: "#C41E3A",
    suitDark: "#8B1528",
    lens: "#C41E3A",
    lensShine: "#E85A6B",
    frame: "#2A0A0F",
    glow: "rgba(196, 30, 58, 0.15)",
    lip: "#C44D5A",
  },
  yellow: {
    skin: "#E8C4A0",
    hair: "#1A1A1A",
    suit: "#D4A017",
    suitDark: "#9B7510",
    lens: "#D4A017",
    lensShine: "#F0C040",
    frame: "#1A1200",
    glow: "rgba(212, 160, 23, 0.15)",
    lip: "#C47070",
  },
  green: {
    skin: "#E8C4A0",
    hair: "#8B2500",
    suit: "#2E8B57",
    suitDark: "#1E5E3A",
    lens: "#2E8B57",
    lensShine: "#50C878",
    frame: "#0A1A10",
    glow: "rgba(46, 139, 87, 0.15)",
    lip: "#C46060",
  },
};

export default function SpyPortrait({ color, name }: SpyPortraitProps) {
  const c = colorMap[color];

  return (
    <div className="group relative flex flex-col items-center">
      {/* Subtle glow behind portrait */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"
        style={{ backgroundColor: c.glow }}
      />

      <svg
        viewBox="0 0 280 360"
        className="w-52 h-auto md:w-64 lg:w-72 relative z-10 drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`skinGrad-${color}`} cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#F0D0B0" />
            <stop offset="100%" stopColor={c.skin} />
          </radialGradient>
          <linearGradient
            id={`suitGrad-${color}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={c.suit} />
            <stop offset="100%" stopColor={c.suitDark} />
          </linearGradient>
          <linearGradient
            id={`lensGrad-${color}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={c.frame} />
            <stop offset="40%" stopColor={c.lens} stopOpacity="0.85" />
            <stop offset="100%" stopColor={c.frame} />
          </linearGradient>
          <filter id={`softShadow-${color}`}>
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Neck */}
        <path
          d="M120,230 L120,280 Q120,290 130,290 L150,290 Q160,290 160,280 L160,230"
          fill={`url(#skinGrad-${color})`}
        />

        {/* Suit / Shoulders */}
        <path
          d="M60,360 L60,310 Q60,280 100,275 L120,290 L140,295 L160,290 L180,275 Q220,280 220,310 L220,360 Z"
          fill={`url(#suitGrad-${color})`}
        />
        {/* Suit collar detail */}
        <path
          d="M120,290 L140,320 L160,290"
          fill="none"
          stroke={c.suitDark}
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Head shape */}
        <ellipse
          cx="140"
          cy="160"
          rx="72"
          ry="85"
          fill={`url(#skinGrad-${color})`}
        />

        {/* Hair */}
        {color === "red" && (
          <>
            <path
              d="M68,155 Q65,90 100,65 Q130,45 160,50 Q195,55 210,80 Q220,100 215,155 Q210,130 200,115 Q185,95 160,85 Q130,78 105,90 Q80,105 72,140 Z"
              fill={c.hair}
            />
            <path
              d="M68,155 Q60,180 58,210 Q56,230 65,240 Q70,220 68,190 Z"
              fill={c.hair}
            />
            <path
              d="M212,155 Q220,180 222,210 Q224,230 215,240 Q210,220 212,190 Z"
              fill={c.hair}
            />
          </>
        )}
        {color === "yellow" && (
          <>
            <path
              d="M68,160 Q65,95 95,68 Q125,45 155,48 Q190,52 210,78 Q225,100 218,160 Q212,125 195,105 Q175,85 150,80 Q120,78 100,95 Q80,112 72,145 Z"
              fill={c.hair}
            />
            <path
              d="M68,160 Q55,200 60,250 Q62,260 68,255 Q65,220 68,190 Z"
              fill={c.hair}
            />
            <path
              d="M212,160 Q225,200 220,250 Q218,260 212,255 Q215,220 212,190 Z"
              fill={c.hair}
            />
          </>
        )}
        {color === "green" && (
          <>
            <path
              d="M68,155 Q68,85 105,62 Q135,45 165,52 Q200,62 215,90 Q225,110 218,155 Q210,120 195,100 Q175,80 148,75 Q118,73 98,90 Q78,110 72,145 Z"
              fill={c.hair}
            />
            <path
              d="M68,155 Q58,190 62,230 Q64,240 70,235 Q66,210 68,185 Z"
              fill={c.hair}
            />
            <path
              d="M212,155 Q222,190 218,230 Q216,240 210,235 Q214,210 212,185 Z"
              fill={c.hair}
            />
          </>
        )}

        {/* Eyebrows */}
        <path
          d="M95,140 Q108,132 122,136"
          fill="none"
          stroke="#3A2A1A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M158,136 Q172,132 185,140"
          fill="none"
          stroke="#3A2A1A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Sunglasses */}
        <g filter={`url(#softShadow-${color})`}>
          {/* Bridge */}
          <path
            d="M128,158 Q140,153 152,158"
            fill="none"
            stroke={c.frame}
            strokeWidth="3"
          />
          {/* Left lens */}
          <ellipse
            cx="110"
            cy="162"
            rx="26"
            ry="20"
            fill={`url(#lensGrad-${color})`}
            stroke={c.frame}
            strokeWidth="2.5"
          />
          {/* Right lens */}
          <ellipse
            cx="170"
            cy="162"
            rx="26"
            ry="20"
            fill={`url(#lensGrad-${color})`}
            stroke={c.frame}
            strokeWidth="2.5"
          />
          {/* Lens shine */}
          <ellipse
            cx="100"
            cy="155"
            rx="8"
            ry="5"
            fill={c.lensShine}
            opacity="0.25"
          />
          <ellipse
            cx="160"
            cy="155"
            rx="8"
            ry="5"
            fill={c.lensShine}
            opacity="0.25"
          />
          {/* Temple arms */}
          <path
            d="M84,158 Q70,156 62,160"
            fill="none"
            stroke={c.frame}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M196,158 Q210,156 218,160"
            fill="none"
            stroke={c.frame}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Nose */}
        <path
          d="M137,175 Q140,195 136,200 Q140,202 144,200 Q140,195 143,175"
          fill="none"
          stroke="#C8A882"
          strokeWidth="1.2"
          opacity="0.5"
        />

        {/* Lips */}
        <path
          d="M125,215 Q133,210 140,213 Q147,210 155,215"
          fill="none"
          stroke={c.lip}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M127,216 Q140,224 153,216"
          fill={c.lip}
          opacity="0.4"
        />

        {/* Subtle jaw shadow */}
        <ellipse
          cx="140"
          cy="240"
          rx="55"
          ry="8"
          fill="black"
          opacity="0.08"
        />
      </svg>

      {/* Name label */}
      <p
        className="mt-4 text-[11px] tracking-[0.3em] uppercase text-white/40 group-hover:text-white/70 transition-colors duration-500"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {name}
      </p>
    </div>
  );
}
