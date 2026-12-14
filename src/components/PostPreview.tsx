/**
 * A small mock of a branded social post that lives inside a ticket stub.
 * No stock photography — pure CSS/SVG so it feels "designed just for you".
 */

interface PostPreviewProps {
  brandName: string;
  brandInitial: string;
  festival: string;
  greeting: string;
  bgFrom: string;
  bgTo: string;
  accent: string;
  ink?: string;
  icon?: "diya" | "star" | "heart" | "sun" | "moon" | "gift";
}

export function PostPreview({
  brandName,
  brandInitial,
  festival,
  greeting,
  bgFrom,
  bgTo,
  accent,
  ink = "#1B1B3A",
  icon = "diya",
}: PostPreviewProps) {
  return (
    <div
      className="aspect-square w-full rounded-md overflow-hidden relative p-4 flex flex-col justify-between"
      style={{
        background: `linear-gradient(140deg, ${bgFrom}, ${bgTo})`,
        color: ink,
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-bold"
          style={{ background: accent, color: ink }}
        >
          {brandInitial}
        </div>
        <span className="text-[11px] font-semibold tracking-wide" style={{ color: ink }}>
          {brandName}
        </span>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <FestivalIcon icon={icon} color={accent} />
      </div>
      <div>
        <div
          className="font-display text-[15px] font-bold leading-tight"
          style={{ color: ink }}
        >
          {greeting}
        </div>
        <div className="text-[9px] font-mono uppercase tracking-widest mt-1 opacity-70">
          {festival}
        </div>
      </div>
    </div>
  );
}

function FestivalIcon({ icon, color }: { icon: PostPreviewProps["icon"]; color: string }) {
  const common = { stroke: color, strokeWidth: 1.5, fill: "none" };
  if (icon === "diya") {
    return (
      <svg viewBox="0 0 60 60" className="h-16 w-16">
        <path d="M12 40 Q30 55 48 40 Q45 46 30 46 Q15 46 12 40Z" fill={color} />
        <path d="M30 20 Q28 30 30 38 Q32 30 30 20" fill={color} />
        <circle cx="30" cy="16" r="3" fill={color} />
      </svg>
    );
  }
  if (icon === "star") {
    return (
      <svg viewBox="0 0 60 60" className="h-14 w-14">
        <path
          d="M30 8 L35 25 L52 25 L38 35 L43 52 L30 42 L17 52 L22 35 L8 25 L25 25 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (icon === "heart") {
    return (
      <svg viewBox="0 0 60 60" className="h-14 w-14">
        <path
          d="M30 48 C10 34 12 18 22 18 C27 18 30 22 30 22 C30 22 33 18 38 18 C48 18 50 34 30 48Z"
          fill={color}
        />
      </svg>
    );
  }
  if (icon === "sun") {
    return (
      <svg viewBox="0 0 60 60" className="h-14 w-14">
        <circle cx="30" cy="30" r="10" fill={color} />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={30 + Math.cos(a) * 15}
              y1={30 + Math.sin(a) * 15}
              x2={30 + Math.cos(a) * 22}
              y2={30 + Math.sin(a) * 22}
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }
  if (icon === "moon") {
    return (
      <svg viewBox="0 0 60 60" className="h-14 w-14">
        <path d="M40 30 A15 15 0 1 1 25 15 A11 11 0 0 0 40 30Z" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 60" className="h-14 w-14" {...common}>
      <rect x="14" y="24" width="32" height="24" fill={color} />
      <rect x="12" y="20" width="36" height="8" fill={color} />
      <line x1="30" y1="14" x2="30" y2="48" stroke="#FBF7EF" strokeWidth="2" />
      <path d="M30 20 Q22 10 18 16 Q18 20 30 20" fill={color} />
      <path d="M30 20 Q38 10 42 16 Q42 20 30 20" fill={color} />
    </svg>
  );
}
