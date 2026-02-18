import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RETROCARD AI — 1950s Style Business Card Generator",
  description:
    "AI-powered business card generator with 1950s retro atomic age styling",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
