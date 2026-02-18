import { NextRequest, NextResponse } from "next/server";

interface CardInput {
  name: string;
  title: string;
  company: string;
  email: string;
  phone?: string;
  website?: string;
  address?: string;
  industry?: string;
  template: "classic" | "modern" | "bold";
}

interface GeneratedCard {
  tagline: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fontSuggestion: string;
  designNotes: string;
  catchphrase: string;
}

// Simple hash for deterministic-but-varied output per company name
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

// ── Color palettes ────────────────────────────────────────────────────────────

const PALETTES = {
  classic: [
    { primary: "#4ECDC4", secondary: "#FF6B6B", accent: "#FFE66D", background: "#FFF8E7", text: "#3D2B1F" },
    { primary: "#5B8DB8", secondary: "#E8834D", accent: "#F2D06B", background: "#F5F0E8", text: "#2C3E50" },
    { primary: "#6BAA75", secondary: "#D4695C", accent: "#F0C040", background: "#FAFAF0", text: "#2D3A2E" },
    { primary: "#9B6B9B", secondary: "#E8834D", accent: "#FFE66D", background: "#FFF5F0", text: "#3D1F3D" },
  ],
  modern: [
    { primary: "#00B4D8", secondary: "#FF6F91", accent: "#FFD60A", background: "#F0F8FF", text: "#1A1A2E" },
    { primary: "#E63946", secondary: "#457B9D", accent: "#F4A261", background: "#F1FAEE", text: "#1D3557" },
    { primary: "#2DC653", secondary: "#FF595E", accent: "#FFCA3A", background: "#F8FFF8", text: "#1B4332" },
    { primary: "#7B2D8B", secondary: "#FF6B35", accent: "#FFE400", background: "#FFF9F0", text: "#2D0A33" },
  ],
  bold: [
    { primary: "#C0392B", secondary: "#2C3E50", accent: "#F1C40F", background: "#FDFCF0", text: "#1A1A1A" },
    { primary: "#1A237E", secondary: "#E65100", accent: "#FFD600", background: "#F5F5FF", text: "#0D0D1A" },
    { primary: "#1B5E20", secondary: "#BF360C", accent: "#F9A825", background: "#F5FFF5", text: "#0A2610" },
    { primary: "#4A0E0E", secondary: "#0D47A1", accent: "#FF8F00", background: "#FFF8F5", text: "#1A0A0A" },
  ],
};

// ── Taglines ──────────────────────────────────────────────────────────────────

const TAGLINES_BY_INDUSTRY: Record<string, string[]> = {
  it: [
    "Tomorrow's Technology, TODAY!",
    "Computing the Future Since Day One!",
    "Where Electrons Meet Excellence!",
    "Binary Dreams, Atomic Reality!",
  ],
  tech: [
    "Tomorrow's Technology, TODAY!",
    "Innovating at the Speed of Light!",
    "Engineering the World of Tomorrow!",
  ],
  finance: [
    "Your Fortune Starts HERE!",
    "Prosperity for the Modern Age!",
    "Banking on a Brighter Tomorrow!",
    "Where Money Meets its Match!",
  ],
  medical: [
    "Health is the NEW Wealth!",
    "Science Serving Humanity — Daily!",
    "A Healthier Tomorrow Starts Today!",
  ],
  food: [
    "Taste the Future of FLAVOR!",
    "Deliciously Ahead of its Time!",
    "From Our Kitchen to Your Table!",
    "The Flavor of the Fabulous Fifties!",
  ],
  fashion: [
    "Style That Stands the Test of Time!",
    "Dressed for the Future, TODAY!",
    "Elegance is ALWAYS in Season!",
  ],
  education: [
    "Knowledge is the KEY to Tomorrow!",
    "Building Brighter Minds, Every Day!",
    "Education for the Atomic Age!",
  ],
  real_estate: [
    "Your Dream Home Awaits!",
    "Building the Future, One Home at a Time!",
    "Where Modern Living Begins!",
  ],
  law: [
    "Justice in the Modern Age!",
    "Your Rights, Expertly Defended!",
    "The Law, Working for YOU!",
  ],
  construction: [
    "Building Tomorrow's World, TODAY!",
    "Craftsmanship for the Atomic Age!",
    "Structures That Stand the Test of Time!",
  ],
};

const DEFAULT_TAGLINES = [
  "The Future is Bright — and SO ARE WE!",
  "Excellence in Every Endeavor!",
  "Progress, Prosperity, and YOU!",
  "Leading the Way into Tomorrow!",
  "Quality You Can Count On!",
  "Where Great Ideas Come to Life!",
];

function getTagline(industry: string, seed: number): string {
  const key = Object.keys(TAGLINES_BY_INDUSTRY).find((k) =>
    industry.toLowerCase().includes(k)
  );
  const pool = key ? TAGLINES_BY_INDUSTRY[key] : DEFAULT_TAGLINES;
  return pick(pool, seed);
}

// ── Catchphrases ──────────────────────────────────────────────────────────────

const CATCHPHRASES_BY_INDUSTRY: Record<string, string[]> = {
  it: [
    "未来のテクノロジーで、ビジネスを加速する！",
    "デジタルの力で、夢を現実に変えよう！",
    "明日の世界を、今日のコードで築く！",
  ],
  tech: [
    "革新の力で、可能性を無限に広げる！",
    "テクノロジーが、あなたの未来を拓く！",
  ],
  finance: [
    "あなたの資産を、より豊かな未来へ！",
    "信頼と実績で、夢の実現をサポート！",
    "堅実な一歩が、輝かしい明日を生む！",
  ],
  medical: [
    "健康こそが、最高の財産です！",
    "最先端の医療で、あなたを笑顔に！",
    "あなたの健康が、私たちの使命！",
  ],
  food: [
    "素材の旨みを、余すことなく届ける！",
    "食卓に、幸せな笑顔を添えて！",
    "一口ごとに、感動が広がる！",
  ],
  fashion: [
    "時代を超えた美しさで、輝きを放て！",
    "あなたの個性が、世界を彩る！",
    "スタイルは、あなた自身の物語！",
  ],
  education: [
    "知識の扉を開け、未来へ羽ばたけ！",
    "学びの力が、人生を豊かにする！",
    "明日のリーダーを、今日育てる！",
  ],
  real_estate: [
    "夢のマイホームを、あなたの手に！",
    "理想の住まいで、新しい人生を！",
    "家族の笑顔が輝く、最高の空間を！",
  ],
  law: [
    "正義と誠実さで、あなたを守る！",
    "法の力で、あなたの権利を守ります！",
    "信頼できる法律の専門家が、そばに！",
  ],
  construction: [
    "確かな技術で、夢の空間を創り上げる！",
    "石の上にも三年、不動の品質で！",
    "一棟一棟に、職人の魂を込めて！",
  ],
};

const DEFAULT_CATCHPHRASES = [
  "情熱と誠実さで、お客様の夢を叶える！",
  "品質・信頼・革新で、明日を切り拓く！",
  "お客様の笑顔が、私たちの原動力！",
  "誠心誠意、最高のサービスをお届け！",
  "共に歩もう、より輝かしい明日へ！",
];

function getCatchphrase(industry: string, seed: number): string {
  const key = Object.keys(CATCHPHRASES_BY_INDUSTRY).find((k) =>
    industry.toLowerCase().includes(k)
  );
  const pool = key ? CATCHPHRASES_BY_INDUSTRY[key] : DEFAULT_CATCHPHRASES;
  return pick(pool, seed + 1);
}

// ── Design notes ──────────────────────────────────────────────────────────────

const DESIGN_NOTES: Record<string, string[]> = {
  classic: [
    "スターバースト・パターンと対角ストライプで、アトミックエイジの躍動感を表現。ターコイズとサーモンのコントラストが1950年代の楽観主義を体現。",
    "ミッドセンチュリーの曲線美とボールドなスラブセリフが融合。クリーム地に暖色系アクセントで温かみと格調を両立。",
    "ダイヤモンド・ディバイダーとコーナー装飾で、原子時代の精密さと優雅さを演出。落ち着いたパレットで品格を表現。",
  ],
  modern: [
    "幾何学的なクリーンラインとビビッドな原色の組み合わせで、1950年代モダニズムの革新性を凝縮。",
    "大胆なタイポグラフィとアシンメトリーなレイアウトで、ジェットエイジの未来志向デザインを現代に再解釈。",
    "高コントラストの配色とシャープなラインが、モダン・アトミックエイジの躍動感を引き出す。",
  ],
  bold: [
    "深みのあるダークトーンとゴールドアクセントで、1950年代の権威ある格調高さを現代に蘇らせる。",
    "太いボーダーとマキシマリストなタイポグラフィで、50年代ポスターアートの力強さを名刺に凝縮。",
    "モノクロームベースに鮮やかなアクセントが映える、ビンテージ・グラフィックデザインの神髄。",
  ],
};

function getDesignNotes(template: string, seed: number): string {
  const pool = DESIGN_NOTES[template] ?? DESIGN_NOTES.classic;
  return pick(pool, seed + 2);
}

// ── Font suggestions ──────────────────────────────────────────────────────────

const FONT_SUGGESTIONS: Record<string, string> = {
  classic: "Playfair Display + Roboto Slab（クラシックなセリフ体の組み合わせ）",
  modern: "Bebas Neue + Roboto Slab（ディスプレイ系 + 可読性の高いスラブ）",
  bold: "Bebas Neue + Playfair Display（インパクト重視の力強い組み合わせ）",
};

// ── Main generation function ──────────────────────────────────────────────────

function generateDesign(input: CardInput): GeneratedCard {
  const seed = hash(input.company + input.name);
  const industry = input.industry ?? "";

  const palettes = PALETTES[input.template] ?? PALETTES.classic;
  const colorScheme = pick(palettes, seed);

  return {
    tagline: getTagline(industry, seed),
    colorScheme,
    fontSuggestion: FONT_SUGGESTIONS[input.template] ?? FONT_SUGGESTIONS.classic,
    designNotes: getDesignNotes(input.template, seed),
    catchphrase: getCatchphrase(industry, seed),
  };
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  const input: CardInput = await request.json();

  if (!input.name || !input.title || !input.company) {
    return NextResponse.json(
      { success: false, error: "名前、役職、会社名は必須です。" },
      { status: 400 }
    );
  }

  const generated = generateDesign(input);
  return NextResponse.json({ success: true, data: generated });
}
