"use client";

import type { CardInput } from "@/types";

interface Props {
  input: CardInput;
  onChange: (updated: Partial<CardInput>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const Field = ({
  label,
  value,
  onChange,
  placeholder,
  required,
  icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  icon: string;
}) => (
  <div className="flex flex-col gap-1">
    <label
      className="text-xs font-bold tracking-widest uppercase"
      style={{ fontFamily: '"Roboto Slab", serif', color: "#3D2B1F", letterSpacing: "0.15em" }}
    >
      {icon} {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm border-2 border-stone-800 outline-none transition-all"
      style={{
        fontFamily: '"Roboto Slab", serif',
        backgroundColor: "#FFFDF5",
        color: "#3D2B1F",
        borderRadius: "2px",
        boxShadow: "2px 2px 0 #3D2B1F",
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = "#4ECDC4";
        e.currentTarget.style.boxShadow = "2px 2px 0 #4ECDC4";
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = "#3D2B1F";
        e.currentTarget.style.boxShadow = "2px 2px 0 #3D2B1F";
      }}
    />
  </div>
);

export function CardForm({ input, onChange, onGenerate, isGenerating }: Props) {
  return (
    <div
      className="flex flex-col gap-0"
      style={{
        border: "3px solid #3D2B1F",
        borderRadius: "4px",
        boxShadow: "6px 6px 0 #3D2B1F",
        overflow: "hidden",
      }}
    >
      {/* Form header */}
      <div
        className="px-6 py-3 flex items-center gap-3"
        style={{ backgroundColor: "#3D2B1F" }}
      >
        <span className="text-2xl">✦</span>
        <div>
          <h2
            className="font-black text-lg leading-none"
            style={{ fontFamily: '"Bebas Neue", Impact, sans-serif', color: "#FFE66D", letterSpacing: "0.1em" }}
          >
            CARD INFORMATION
          </h2>
          <p className="text-xs" style={{ color: "#4ECDC4", fontFamily: '"Roboto Slab", serif' }}>
            あなたの情報を入力してください
          </p>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-4" style={{ backgroundColor: "#FFF8E7" }}>
        {/* Template selector */}
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: '"Roboto Slab", serif', color: "#3D2B1F", letterSpacing: "0.15em" }}
          >
            ◈ テンプレート
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["classic", "modern", "bold"] as const).map((t) => (
              <button
                key={t}
                onClick={() => onChange({ template: t })}
                className="py-2 text-xs font-bold tracking-wider uppercase border-2 transition-all"
                style={{
                  fontFamily: '"Roboto Slab", serif',
                  borderColor: input.template === t ? "#4ECDC4" : "#3D2B1F",
                  backgroundColor: input.template === t ? "#3D2B1F" : "#FFFDF5",
                  color: input.template === t ? "#FFE66D" : "#3D2B1F",
                  boxShadow: input.template === t ? "2px 2px 0 #4ECDC4" : "2px 2px 0 #3D2B1F",
                  borderRadius: "2px",
                  letterSpacing: "0.1em",
                }}
              >
                {t === "classic" ? "🎩 Classic" : t === "modern" ? "⚡ Modern" : "🔥 Bold"}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-stone-300" />

        {/* Required fields */}
        <div className="grid grid-cols-1 gap-3">
          <Field label="お名前" value={input.name} onChange={(v) => onChange({ name: v })} placeholder="山田 太郎" required icon="◉" />
          <Field label="役職" value={input.title} onChange={(v) => onChange({ title: v })} placeholder="代表取締役" required icon="◈" />
          <Field label="会社名" value={input.company} onChange={(v) => onChange({ company: v })} placeholder="株式会社テック" required icon="⊕" />
          <Field label="業種" value={input.industry} onChange={(v) => onChange({ industry: v })} placeholder="IT・テクノロジー" icon="✦" />
        </div>

        <div className="h-px bg-stone-300" />

        {/* Contact fields */}
        <div className="grid grid-cols-1 gap-3">
          <Field label="メールアドレス" value={input.email} onChange={(v) => onChange({ email: v })} placeholder="taro@example.com" required icon="✉" />
          <Field label="電話番号" value={input.phone} onChange={(v) => onChange({ phone: v })} placeholder="03-1234-5678" icon="☎" />
          <Field label="ウェブサイト" value={input.website} onChange={(v) => onChange({ website: v })} placeholder="www.example.com" icon="⊙" />
          <Field label="住所" value={input.address} onChange={(v) => onChange({ address: v })} placeholder="東京都渋谷区..." icon="◎" />
        </div>

        {/* Generate button */}
        <button
          onClick={onGenerate}
          disabled={isGenerating || !input.name || !input.title || !input.company || !input.email}
          className="w-full py-4 font-black text-lg tracking-widest uppercase transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
          style={{
            fontFamily: '"Bebas Neue", Impact, sans-serif',
            backgroundColor: isGenerating ? "#4ECDC4" : "#FF6B6B",
            color: "#FFF8E7",
            border: "3px solid #3D2B1F",
            borderRadius: "2px",
            boxShadow: isGenerating ? "none" : "4px 4px 0 #3D2B1F",
            letterSpacing: "0.2em",
            transform: isGenerating ? "translate(2px, 2px)" : "none",
          }}
        >
          {isGenerating ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block animate-spin">✦</span>
              AI 生成中...
            </span>
          ) : (
            "✦ AI で名刺を生成 ✦"
          )}
        </button>
      </div>
    </div>
  );
}
