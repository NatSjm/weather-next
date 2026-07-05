import type { Metadata } from "next";
import { Onest, JetBrains_Mono } from "next/font/google";

import { TopBar } from "@/components/shell";
import { uk } from "@/lib/i18n/uk";

import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Надворі — Weather Explorer",
  description: "Де провести вихідні? Комфортний прогноз погоди для ваших планів.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${onest.variable} ${jetbrainsMono.variable} h-full`}
      data-theme="light"
    >
      <body className="min-h-full flex flex-col">
        <TopBar strings={uk} />
        <main style={{ flex: 1, width: "100%" }}>{children}</main>
      </body>
    </html>
  );
}
