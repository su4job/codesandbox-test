"use client";

import { useState } from "react";
import type { CardInput, GeneratedCard, ApiResponse } from "@/types";

export function useCardGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState<GeneratedCard | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = async (input: CardInput) => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const result: ApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "生成に失敗しました。");
      }

      setGenerated(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "不明なエラーが発生しました。");
    } finally {
      setIsGenerating(false);
    }
  };

  const reset = () => {
    setGenerated(null);
    setError(null);
  };

  return { generate, isGenerating, generated, error, reset };
}
