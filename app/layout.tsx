import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GENYON — Organic Algorithm",
  description: "Desenvolvido com ciência. Potenciado por IA. GENYON é mais do que um suplemento — é um algoritmo orgânico.",
  metadataBase: new URL("https://genyon-landing-oficial-website.vercel.app"),
  openGraph: {
    title: "GENYON — Organic Algorithm",
    description: "Sistema biológico inteligente: Day & Night.",
    url: "https://genyon-landing-oficial-website.vercel.app",
    type: "website",
    images: [{ url: "/og.svg", width: 1200, height: 630 }]
  },
  icons: [
    { rel: "icon", url: "/favicon.svg" }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
