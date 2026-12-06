import Image from "next/image";
import type { ArtKind, Product } from "@/lib/products";
import { cn } from "@/lib/format";

/** Illustration vectorielle d'un appareil (remplacée par la photo si `image` est fournie). */
export function ProductVisual({
  product,
  className,
  priority,
  sizes = "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw",
}: {
  product: Product;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (product.image) {
    const cover = product.imageFit === "cover";
    return (
      <Image
        src={product.image}
        alt={`${product.name} ${product.condition === "Neuf" ? "neuf" : product.condition.toLowerCase()}`}
        fill
        sizes={sizes}
        className={cn(cover ? "object-cover object-center" : "object-contain p-[6%]", className)}
        priority={priority}
      />
    );
  }
  return <DeviceArt kind={product.art} tint={product.tint} className={className} label={product.name} />;
}

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + amt * 255)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
};

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 170;
};

export function DeviceArt({ kind, tint, className, label }: { kind: ArtKind; tint: string; className?: string; label?: string }) {
  const body = tint;
  const edge = shade(tint, isLight(tint) ? -0.18 : 0.14);
  const deep = shade(tint, -0.08);
  const screen = "#141416";
  const stroke = "rgba(38,38,39,0.18)";

  const Lens = ({ x, y, r }: { x: number; y: number; r: number }) => (
    <g>
      <circle cx={x} cy={y} r={r} fill={edge} />
      <circle cx={x} cy={y} r={r * 0.72} fill="#0c0d10" />
      <circle cx={x - r * 0.22} cy={y - r * 0.22} r={r * 0.18} fill="#fff" opacity=".35" />
    </g>
  );

  const art: Record<ArtKind, React.ReactNode> = {
    phone: (
      <g>
        {/* avant, légèrement derrière */}
        <rect x="58" y="30" width="70" height="142" rx="16" fill={screen} stroke={edge} strokeWidth="3" />
        <rect x="83" y="37" width="20" height="6" rx="3" fill="#000" />
        <rect x="63" y="35" width="60" height="132" rx="12" fill="url(#scr)" opacity=".9" />
        {/* dos */}
        <rect x="88" y="40" width="70" height="142" rx="16" fill={body} stroke={edge} strokeWidth="3" />
        <rect x="96" y="48" width="34" height="34" rx="9" fill={deep} stroke={stroke} />
        <Lens x={105} y={57} r={6.2} />
        <Lens x={105} y={73} r={6.2} />
        <Lens x={120} y={65} r={6.2} />
        <circle cx="121" cy="54" r="2" fill="#f2e6c8" />
        <circle cx="121" cy="76" r="2" fill="#0c0d10" />
      </g>
    ),
    "phone-flip": (
      <g>
        <rect x="62" y="40" width="76" height="124" rx="16" fill={body} stroke={edge} strokeWidth="3" />
        <line x1="62" y1="102" x2="138" y2="102" stroke={edge} strokeWidth="3" />
        <rect x="70" y="48" width="60" height="46" rx="10" fill={screen} />
        <Lens x={80} y={60} r={6} />
        <Lens x={96} y={60} r={6} />
        <rect x="104" y="72" width="20" height="14" rx="4" fill="url(#scr)" />
      </g>
    ),
    tablet: (
      <g>
        <rect x="40" y="36" width="120" height="132" rx="14" fill={body} stroke={edge} strokeWidth="3" />
        <rect x="47" y="43" width="106" height="118" rx="9" fill={screen} />
        <rect x="47" y="43" width="106" height="118" rx="9" fill="url(#scr)" opacity=".85" />
        <circle cx="100" cy="40" r="1.6" fill="#000" />
      </g>
    ),
    laptop: (
      <g>
        <rect x="42" y="50" width="116" height="78" rx="8" fill={body} stroke={edge} strokeWidth="3" />
        <rect x="48" y="56" width="104" height="66" rx="4" fill={screen} />
        <rect x="48" y="56" width="104" height="66" rx="4" fill="url(#scr)" opacity=".85" />
        <path d="M30 132h140l-6 10H36z" fill={body} stroke={edge} strokeWidth="3" strokeLinejoin="round" />
        <rect x="88" y="132" width="24" height="3" rx="1.5" fill={edge} />
      </g>
    ),
    watch: (
      <g>
        <rect x="80" y="26" width="40" height="40" rx="10" fill={deep} />
        <rect x="80" y="134" width="40" height="40" rx="10" fill={deep} />
        <rect x="66" y="58" width="68" height="84" rx="20" fill={edge} />
        <rect x="71" y="63" width="58" height="74" rx="15" fill={screen} />
        <circle cx="100" cy="100" r="22" fill="none" stroke="#EE5014" strokeWidth="5" strokeDasharray="100 40" strokeLinecap="round" />
        <circle cx="100" cy="100" r="13" fill="none" stroke="#9fb4a4" strokeWidth="5" strokeDasharray="60 30" strokeLinecap="round" />
        <rect x="134" y="84" width="5" height="16" rx="2.5" fill={edge} />
      </g>
    ),
    earbuds: (
      <g>
        <rect x="56" y="74" width="88" height="80" rx="26" fill={body} stroke={edge} strokeWidth="3" />
        <line x1="58" y1="100" x2="142" y2="100" stroke={edge} strokeWidth="2" />
        <circle cx="100" cy="120" r="3" fill={edge} />
        <g transform="translate(66 34)">
          <ellipse cx="14" cy="16" rx="13" ry="12" fill={body} stroke={edge} strokeWidth="2.5" />
          <rect x="16" y="18" width="9" height="32" rx="4.5" fill={body} stroke={edge} strokeWidth="2.5" />
        </g>
        <g transform="translate(106 30) scale(-1 1) translate(-28 0)">
          <ellipse cx="14" cy="16" rx="13" ry="12" fill={body} stroke={edge} strokeWidth="2.5" />
          <rect x="16" y="18" width="9" height="32" rx="4.5" fill={body} stroke={edge} strokeWidth="2.5" />
        </g>
      </g>
    ),
    "console-tower": (
      <g>
        {/* cœur noir */}
        <path d="M84 40h32v132H84z" fill="#17181b" />
        {/* ailes blanches évasées */}
        <path d="M84 44c-14-6-26-8-30-2-4 6-2 20-2 40v74c0 10 6 16 16 16h16z" fill={body} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M116 44c14-6 26-8 30-2 4 6 2 20 2 40v74c0 10-6 16-16 16h-16z" fill={shade(tint, -0.05)} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M60 60c8-6 16-8 24-6M140 60c-8-6-16-8-24-6" stroke={edge} strokeWidth="1.4" fill="none" opacity=".6" />
        <rect x="90" y="52" width="20" height="3" rx="1.5" fill="#2e3036" />
        <circle cx="100" cy="164" r="2.2" fill="#5a7bd0" />
        <path d="M80 176h40l-3 8H83z" fill="#17181b" />
      </g>
    ),
    "console-box": (
      <g>
        <path d="M34 92l66-24 66 24-66 24z" fill={shade(tint, 0.08)} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34 92v22l66 24v-22z" fill={tint} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M166 92v22l-66 24v-22z" fill={deep} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M100 116v22" stroke={edge} strokeWidth="2" />
        <circle cx="140" cy="113" r="2.4" fill="#EE5014" />
        <path d="M52 106l30 11" stroke={edge} strokeWidth="1.6" />
      </g>
    ),
    "console-slim": (
      <g>
        <path d="M40 98l60-20 60 20-60 20z" fill={shade(tint, 0.08)} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M40 98v14l60 20v-14z" fill={tint} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M160 98v14l-60 20v-14z" fill={deep} stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="100" cy="98" r="10" fill="none" stroke={edge} strokeWidth="1.6" />
        <circle cx="136" cy="113" r="2" fill="#EE5014" />
      </g>
    ),
    handheld: (
      <g>
        <rect x="30" y="70" width="28" height="70" rx="14" fill="#2c2d31" stroke={edge} strokeWidth="2.5" />
        <rect x="142" y="70" width="28" height="70" rx="14" fill="#2c2d31" stroke={edge} strokeWidth="2.5" />
        <rect x="56" y="68" width="88" height="74" rx="8" fill={body} stroke={edge} strokeWidth="2.5" />
        <rect x="62" y="74" width="76" height="62" rx="4" fill="url(#scr)" />
        <circle cx="44" cy="92" r="6" fill="#18191b" />
        <circle cx="156" cy="118" r="6" fill="#18191b" />
      </g>
    ),
    controller: (
      <g>
        <path
          d="M64 70h72c18 0 28 14 32 34l6 34c3 16-12 24-22 12l-14-18H62l-14 18c-10 12-25 4-22-12l6-34c4-20 14-34 32-34z"
          fill={body}
          stroke={edge}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="78" cy="112" r="10" fill={deep} stroke={edge} strokeWidth="2" />
        <circle cx="122" cy="112" r="10" fill={deep} stroke={edge} strokeWidth="2" />
        <path d="M58 90h12M64 84v12" stroke={edge} strokeWidth="3" strokeLinecap="round" />
        <circle cx="138" cy="84" r="3" fill={edge} />
        <circle cx="146" cy="92" r="3" fill={edge} />
        <circle cx="130" cy="92" r="3" fill={edge} />
        <circle cx="138" cy="100" r="3" fill="#EE5014" />
      </g>
    ),
    charger: (
      <g>
        <rect x="66" y="66" width="68" height="68" rx="14" fill={body} stroke={edge} strokeWidth="3" />
        <rect x="86" y="96" width="28" height="8" rx="4" fill={edge} />
        <path d="M88 66V46M112 66V46" stroke="#b7b4ad" strokeWidth="5" strokeLinecap="round" />
        <path d="M100 134c0 24 20 18 30 34" fill="none" stroke={body} strokeWidth="7" strokeLinecap="round" />
        <path d="M100 134c0 24 20 18 30 34" fill="none" stroke={edge} strokeWidth="1.2" strokeLinecap="round" />
      </g>
    ),
    case: (
      <g>
        <rect x="62" y="28" width="78" height="148" rx="18" fill={body} fillOpacity=".55" stroke={edge} strokeWidth="3" />
        <rect x="70" y="36" width="36" height="36" rx="10" fill="none" stroke={edge} strokeWidth="2.5" />
        <circle cx="101" cy="118" r="24" fill="none" stroke={edge} strokeWidth="2.5" strokeDasharray="4 4" />
        <rect x="140" y="60" width="4" height="22" rx="2" fill={edge} />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 200 200" className={cn("h-full w-full", className)} role="img" aria-label={label}>
      <defs>
        <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2a2d" />
          <stop offset=".65" stopColor="#151517" />
          <stop offset="1" stopColor="#EE5014" stopOpacity=".55" />
        </linearGradient>
        <radialGradient id="floor" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#262627" stopOpacity=".18" />
          <stop offset="1" stopColor="#262627" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="64" ry="8" fill="url(#floor)" />
      {art[kind]}
    </svg>
  );
}
