import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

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

export async function POST(request: NextRequest) {
  const input: CardInput = await request.json();

  if (!input.name || !input.title || !input.company) {
    return NextResponse.json(
      { success: false, error: "名前、役職、会社名は必須です。" },
      { status: 400 }
    );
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
      return NextResponse.json(
        { success: false, error: "AI応答の形式が不正です。" },
        { status: 500 }
      );
    }

    let jsonText = content.text.trim();
    jsonText = jsonText.replace(/^```json\n?/, "").replace(/\n?```$/, "");
    jsonText = jsonText.replace(/^```\n?/, "").replace(/\n?```$/, "");

    const generated = JSON.parse(jsonText);
    return NextResponse.json({ success: true, data: generated });
  } catch (err) {
    console.error("AI generation error:", err);
    return NextResponse.json(
      { success: false, error: "AI生成中にエラーが発生しました。" },
      { status: 500 }
    );
  }
}
