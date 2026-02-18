import type { GeneratedCard } from "../types";

interface Props {
  generated: GeneratedCard;
  onDownload: () => void;
  onReset: () => void;
}

const ColorSwatch = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div
      className="w-8 h-8 border-2 border-stone-800 flex-shrink-0"
      style={{ backgroundColor: color, borderRadius: "2px", boxShadow: "2px 2px 0 #3D2B1F" }}
    />
    <div>
      <div className="text-xs font-bold" style={{ fontFamily: '"Roboto Slab", serif', color: "#3D2B1F" }}>
        {label}
      </div>
      <div className="text-xs" style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E" }}>
        {color}
      </div>
    </div>
  </div>
);

export function DesignPanel({ generated, onDownload, onReset }: Props) {
  return (
    <div
      className="flex flex-col gap-0 h-full"
      style={{
        border: "3px solid #3D2B1F",
        borderRadius: "4px",
        boxShadow: "6px 6px 0 #3D2B1F",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        className="px-6 py-3 flex items-center gap-3"
        style={{ backgroundColor: "#4ECDC4" }}
      >
        <span className="text-2xl">⚡</span>
        <div>
          <h2
            className="font-black text-lg leading-none"
            style={{ fontFamily: '"Bebas Neue", Impact, sans-serif', color: "#3D2B1F", letterSpacing: "0.1em" }}
          >
            AI DESIGN REPORT
          </h2>
          <p className="text-xs" style={{ color: "#3D2B1F", fontFamily: '"Roboto Slab", serif', opacity: 0.7 }}>
            AIが生成したデザイン情報
          </p>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-5 flex-1" style={{ backgroundColor: "#FFF8E7" }}>
        {/* Tagline */}
        <div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-2"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.15em" }}
          >
            ◈ タグライン
          </div>
          <div
            className="text-lg font-black px-4 py-2 border-l-4"
            style={{
              fontFamily: '"Playfair Display", serif',
              color: "#3D2B1F",
              borderColor: "#FF6B6B",
              backgroundColor: "rgba(255,107,107,0.08)",
            }}
          >
            {generated.tagline}
          </div>
        </div>

        {/* Catchphrase */}
        <div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-2"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.15em" }}
          >
            ✦ キャッチコピー
          </div>
          <div
            className="text-sm italic px-4 py-2 border-l-4"
            style={{
              fontFamily: '"Playfair Display", serif',
              color: "#3D2B1F",
              borderColor: "#FFE66D",
              backgroundColor: "rgba(255,230,109,0.12)",
            }}
          >
            "{generated.catchphrase}"
          </div>
        </div>

        {/* Color scheme */}
        <div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-3"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.15em" }}
          >
            ◉ カラースキーム
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ColorSwatch color={generated.colorScheme.primary} label="プライマリ" />
            <ColorSwatch color={generated.colorScheme.secondary} label="セカンダリ" />
            <ColorSwatch color={generated.colorScheme.accent} label="アクセント" />
            <ColorSwatch color={generated.colorScheme.background} label="背景" />
          </div>
        </div>

        {/* Font & Design notes */}
        <div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-2"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.15em" }}
          >
            ⊕ デザインノート
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#3D2B1F" }}
          >
            {generated.designNotes}
          </p>
          <p
            className="text-xs mt-2 italic"
            style={{ fontFamily: '"Playfair Display", serif', color: "#7C6A5E" }}
          >
            推奨フォント: {generated.fontSuggestion}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={onDownload}
            className="flex-1 py-3 font-black tracking-wider uppercase text-sm transition-all"
            style={{
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              backgroundColor: "#3D2B1F",
              color: "#FFE66D",
              border: "2px solid #3D2B1F",
              borderRadius: "2px",
              boxShadow: "3px 3px 0 #FF6B6B",
              letterSpacing: "0.15em",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translate(-1px, -1px)";
              e.currentTarget.style.boxShadow = "4px 4px 0 #FF6B6B";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "3px 3px 0 #FF6B6B";
            }}
          >
            ↓ PNG ダウンロード
          </button>
          <button
            onClick={onReset}
            className="px-4 py-3 font-bold tracking-wider uppercase text-xs transition-all"
            style={{
              fontFamily: '"Roboto Slab", serif',
              backgroundColor: "#FFF8E7",
              color: "#3D2B1F",
              border: "2px solid #3D2B1F",
              borderRadius: "2px",
              boxShadow: "3px 3px 0 #3D2B1F",
              letterSpacing: "0.1em",
            }}
          >
            ↺ リセット
          </button>
        </div>
      </div>
    </div>
  );
}
