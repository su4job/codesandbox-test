import { useRef, useState, useCallback } from "react";
import { CardForm } from "./components/CardForm";
import { BusinessCardPreview } from "./components/BusinessCardPreview";
import { DesignPanel } from "./components/DesignPanel";
import { useCardGenerator } from "./hooks/useCardGenerator";
import type { CardInput } from "./types";

const DEFAULT_INPUT: CardInput = {
  name: "",
  title: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  address: "",
  industry: "",
  template: "classic",
};

// Atomic starburst decoration
const AtomicOrb = ({ size, color, style }: { size: number; color: string; style?: React.CSSProperties }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      border: `3px solid ${color}`,
      opacity: 0.15,
      ...style,
    }}
  />
);

export default function App() {
  const [input, setInput] = useState<CardInput>(DEFAULT_INPUT);
  const cardRef = useRef<HTMLDivElement>(null);
  const { generate, isGenerating, generated, error, reset } = useCardGenerator();

  const handleChange = useCallback((updates: Partial<CardInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleGenerate = useCallback(() => {
    generate(input);
  }, [generate, input]);

  const handleReset = useCallback(() => {
    reset();
    setInput(DEFAULT_INPUT);
  }, [reset]);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(cardRef.current, {
      scale: 3,
      backgroundColor: null,
      logging: false,
    });
    const link = document.createElement("a");
    link.download = `${input.name || "business-card"}_retrocard.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [input.name]);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: "#FFF8E7" }}
    >
      {/* Background decoration */}
      <AtomicOrb size={300} color="#4ECDC4" style={{ top: -80, right: -80 }} />
      <AtomicOrb size={200} color="#FF6B6B" style={{ bottom: -60, left: -60 }} />
      <AtomicOrb size={150} color="#FFE66D" style={{ top: "40%", left: "50%", transform: "translateX(-50%)" }} />

      {/* Header */}
      <header
        className="relative z-10"
        style={{ borderBottom: "3px solid #3D2B1F", backgroundColor: "#3D2B1F" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Atomic logo */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full border-2"
                style={{ borderColor: "#FFE66D" }}
              />
              <div
                className="absolute w-8 h-px"
                style={{ backgroundColor: "#4ECDC4", transform: "rotate(45deg)" }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: "#FF6B6B" }}
              />
            </div>
            <div>
              <h1
                className="text-3xl font-black leading-none"
                style={{
                  fontFamily: '"Bebas Neue", Impact, sans-serif',
                  color: "#FFE66D",
                  letterSpacing: "0.1em",
                }}
              >
                RETROCARD AI
              </h1>
              <p
                className="text-xs tracking-widest"
                style={{
                  fontFamily: '"Roboto Slab", serif',
                  color: "#4ECDC4",
                  letterSpacing: "0.2em",
                }}
              >
                ✦ 1950s STYLE BUSINESS CARD GENERATOR ✦
              </p>
            </div>
          </div>
          <div
            className="hidden md:flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-widest"
            style={{
              fontFamily: '"Roboto Slab", serif',
              color: "#3D2B1F",
              backgroundColor: "#FFE66D",
              border: "2px solid #FFE66D",
              borderRadius: "2px",
              boxShadow: "3px 3px 0 #FF6B6B",
              letterSpacing: "0.15em",
            }}
          >
            POWERED BY CLAUDE AI ✦
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8">
          {/* Left: Form */}
          <div>
            <CardForm
              input={input}
              onChange={handleChange}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right: Preview + Design panel */}
          <div className="flex flex-col gap-6">
            {/* Preview section */}
            <div>
              <div
                className="text-xs font-bold tracking-widest uppercase mb-3 flex items-center gap-2"
                style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.2em" }}
              >
                <span>◈</span>
                <span>名刺プレビュー (540 × 300px)</span>
              </div>

              {/* Card preview container */}
              <div
                className="flex items-center justify-center p-8 relative"
                style={{
                  backgroundColor: "#E8E0D5",
                  border: "3px solid #3D2B1F",
                  borderRadius: "4px",
                  backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(0,0,0,0.03) 20px, rgba(0,0,0,0.03) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(0,0,0,0.03) 20px, rgba(0,0,0,0.03) 21px)",
                  overflow: "hidden",
                }}
              >
                {/* Desk surface texture effect */}
                <div className="transform hover:scale-105 transition-transform duration-300">
                  <BusinessCardPreview ref={cardRef} input={input} generated={generated} />
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div
                  className="mt-3 px-4 py-3 text-sm border-2"
                  style={{
                    fontFamily: '"Roboto Slab", serif',
                    color: "#C0392B",
                    backgroundColor: "rgba(192,57,43,0.08)",
                    borderColor: "#C0392B",
                    borderRadius: "2px",
                    boxShadow: "2px 2px 0 #C0392B",
                  }}
                >
                  ⚠ {error}
                </div>
              )}
            </div>

            {/* Design panel - only shown after generation */}
            {generated && (
              <DesignPanel
                generated={generated}
                onDownload={handleDownload}
                onReset={handleReset}
              />
            )}

            {/* Initial hint */}
            {!generated && (
              <div
                className="flex flex-col items-center justify-center py-8 gap-3"
                style={{
                  border: "3px dashed #C4B9AF",
                  borderRadius: "4px",
                  backgroundColor: "rgba(255,248,231,0.5)",
                }}
              >
                <div className="text-4xl opacity-30">✦</div>
                <p
                  className="text-sm text-center"
                  style={{ fontFamily: '"Playfair Display", serif', color: "#7C6A5E" }}
                >
                  情報を入力して「AI で名刺を生成」をクリックすると
                  <br />
                  <strong>1950年代スタイル</strong>のデザイン提案が届きます
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 mt-12 py-4"
        style={{ borderTop: "3px solid #3D2B1F", backgroundColor: "#3D2B1F" }}
      >
        <p
          className="text-center text-xs tracking-widest"
          style={{ fontFamily: '"Roboto Slab", serif', color: "#7C6A5E", letterSpacing: "0.2em" }}
        >
          ✦ RETROCARD AI — BRINGING THE FABULOUS FIFTIES TO YOUR BUSINESS ✦
        </p>
      </footer>
    </div>
  );
}
