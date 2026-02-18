import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Anthropic from "@anthropic-ai/sdk";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface CardInput {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website?: string;
  address?: string;
  tagline?: string;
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

app.post("/api/generate", async (req, res) => {
  const input: CardInput = req.body;

  if (!input.name || !input.title || !input.company) {
    return res.status(400).json({ error: "名前、役職、会社名は必須です。" });
  }

  const prompt = `
あなたは1950年代のアメリカン・ミッドセンチュリーモダンデザインの専門家です。
以下の情報をもとに、1950年代の雰囲気（アトミックエイジ、ミッドセンチュリーモダン）を持つビジネスカードのデザイン提案をJSONで返してください。

入力情報:
- 名前: ${input.name}
- 役職: ${input.title}
- 会社名: ${input.company}
- 業種: ${input.industry || "不明"}
- テンプレート: ${input.template}

以下のJSON形式で返してください（コードブロックなし、純粋なJSONのみ）:
{
  "tagline": "キャッチーな英語のタグライン（1950年代風、例: 'The Future is NOW!'）",
  "colorScheme": {
    "primary": "HEX色コード（1950年代の代表色: ターコイズ、サーモンピンク、マスタードイエロー等）",
    "secondary": "HEX色コード",
    "accent": "HEX色コード（アクセント）",
    "background": "HEX色コード（背景、クリーム・アイボリー系）",
    "text": "HEX色コード（テキスト、ダーク）"
  },
  "fontSuggestion": "フォント名の提案（例: 'Rockwell, Slab Serif'）",
  "designNotes": "1950年代デザイン要素の説明（日本語、100字以内）",
  "catchphrase": "日本語のキャッチコピー（業種に合わせた1950年代風のセリフ）"
}

必ずJSONのみを返し、説明文は含めないでください。
`;

  try {
    const message = await anthropic.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return res.status(500).json({ error: "AI応答の形式が不正です。" });
    }

    let jsonText = content.text.trim();
    // Remove markdown code blocks if present
    jsonText = jsonText.replace(/^```json\n?/, "").replace(/\n?```$/, "");
    jsonText = jsonText.replace(/^```\n?/, "").replace(/\n?```$/, "");

    const generated: GeneratedCard = JSON.parse(jsonText);
    return res.json({ success: true, data: generated });
  } catch (err) {
    console.error("AI generation error:", err);
    return res.status(500).json({ error: "AI生成中にエラーが発生しました。" });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
