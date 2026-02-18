import { forwardRef } from "react";
import type { CardInput, GeneratedCard } from "../types";

interface Props {
  input: CardInput;
  generated: GeneratedCard | null;
}

// Atomic age starburst SVG
const Starburst = ({ color }: { color: string }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 30 + 8 * Math.cos(angle);
      const y1 = 30 + 8 * Math.sin(angle);
      const x2 = 30 + 28 * Math.cos(angle);
      const y2 = 30 + 28 * Math.sin(angle);
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="30" cy="30" r="7" fill={color} />
  </svg>
);

// Diamond divider
const DiamondDivider = ({ color }: { color: string }) => (
  <div className="flex items-center gap-2 my-1">
    <div className="flex-1 h-px" style={{ backgroundColor: color, opacity: 0.5 }} />
    <svg width="10" height="10" viewBox="0 0 10 10">
      <polygon points="5,0 10,5 5,10 0,5" fill={color} />
    </svg>
    <div className="flex-1 h-px" style={{ backgroundColor: color, opacity: 0.5 }} />
  </div>
);

const DEFAULT_COLORS = {
  primary: "#4ECDC4",
  secondary: "#FF6B6B",
  accent: "#FFE66D",
  background: "#FFF8E7",
  text: "#3D2B1F",
};

export const BusinessCardPreview = forwardRef<HTMLDivElement, Props>(
  ({ input, generated }, ref) => {
    const colors = generated?.colorScheme ?? DEFAULT_COLORS;
    const tagline = generated?.tagline ?? "YOUR TAGLINE HERE";

    return (
      <div
        ref={ref}
        className="relative overflow-hidden select-none"
        style={{
          width: "540px",
          height: "300px",
          backgroundColor: colors.background,
          borderRadius: "8px",
          border: `3px solid ${colors.text}`,
          boxShadow: `6px 6px 0px ${colors.text}`,
          fontFamily: '"Playfair Display", Georgia, serif',
        }}
      >
        {/* Retro stripe pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(0,0,0,0.025) 8px, rgba(0,0,0,0.025) 16px)`,
          }}
        />

        {/* Corner starbursts */}
        <div className="absolute top-2 left-2 opacity-70">
          <Starburst color={colors.primary} />
        </div>
        <div className="absolute bottom-2 right-2 opacity-70" style={{ transform: "rotate(15deg)" }}>
          <Starburst color={colors.secondary} />
        </div>

        {/* Top accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-2"
          style={{ backgroundColor: colors.primary }}
        />
        {/* Bottom accent bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-2"
          style={{ backgroundColor: colors.secondary }}
        />

        {/* Left color block */}
        <div
          className="absolute left-0 top-2 bottom-2 w-20 flex flex-col items-center justify-center gap-2"
          style={{ backgroundColor: colors.primary }}
        >
          {/* Company initial */}
          <div
            className="text-4xl font-black leading-none"
            style={{
              color: colors.background,
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              textShadow: `2px 2px 0px rgba(0,0,0,0.3)`,
            }}
          >
            {input.company ? input.company.charAt(0).toUpperCase() : "?"}
          </div>
          <div
            className="w-8 h-px"
            style={{ backgroundColor: colors.background, opacity: 0.7 }}
          />
          <div
            className="text-xs font-bold tracking-widest text-center px-1"
            style={{
              color: colors.background,
              fontFamily: '"Roboto Slab", serif',
              fontSize: "7px",
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              transform: "rotate(180deg)",
              letterSpacing: "0.2em",
            }}
          >
            {input.company || "COMPANY"}
          </div>
        </div>

        {/* Main content area */}
        <div className="absolute left-20 right-0 top-2 bottom-2 flex flex-col justify-between px-6 py-4">
          {/* Tagline */}
          <div
            className="text-xs tracking-widest uppercase text-right"
            style={{
              color: colors.secondary,
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              fontSize: "11px",
              letterSpacing: "0.3em",
            }}
          >
            ✦ {tagline} ✦
          </div>

          {/* Name & Title */}
          <div className="flex-1 flex flex-col justify-center">
            <div
              className="font-black leading-none mb-1"
              style={{
                color: colors.text,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: input.name.length > 12 ? "22px" : "28px",
              }}
            >
              {input.name || "Your Name"}
            </div>

            <DiamondDivider color={colors.primary} />

            <div
              className="font-semibold tracking-wider"
              style={{
                color: colors.primary,
                fontFamily: '"Roboto Slab", serif',
                fontSize: "12px",
                letterSpacing: "0.15em",
              }}
            >
              {input.title || "Your Title"}
            </div>

            {generated?.catchphrase && (
              <div
                className="italic mt-1 text-xs"
                style={{
                  color: colors.text,
                  opacity: 0.65,
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "10px",
                }}
              >
                "{generated.catchphrase}"
              </div>
            )}
          </div>

          {/* Contact info */}
          <div className="space-y-0.5">
            <DiamondDivider color={colors.accent} />
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 mt-1">
              {input.phone && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: colors.text, fontFamily: '"Roboto Slab", serif' }}
                >
                  <span style={{ color: colors.secondary }}>☎</span>
                  <span style={{ fontSize: "10px" }}>{input.phone}</span>
                </div>
              )}
              {input.email && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: colors.text, fontFamily: '"Roboto Slab", serif' }}
                >
                  <span style={{ color: colors.secondary }}>✉</span>
                  <span style={{ fontSize: "10px" }}>{input.email}</span>
                </div>
              )}
              {input.website && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: colors.text, fontFamily: '"Roboto Slab", serif' }}
                >
                  <span style={{ color: colors.secondary }}>⊕</span>
                  <span style={{ fontSize: "10px" }}>{input.website}</span>
                </div>
              )}
              {input.address && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: colors.text, fontFamily: '"Roboto Slab", serif' }}
                >
                  <span style={{ color: colors.secondary }}>◉</span>
                  <span style={{ fontSize: "10px" }}>{input.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Accent dot pattern (atomic age) */}
        <div
          className="absolute"
          style={{
            right: "90px",
            top: "8px",
            width: "40px",
            height: "40px",
            backgroundImage: `radial-gradient(circle, ${colors.accent} 1.5px, transparent 1.5px)`,
            backgroundSize: "8px 8px",
            opacity: 0.5,
          }}
        />
      </div>
    );
  }
);

BusinessCardPreview.displayName = "BusinessCardPreview";
