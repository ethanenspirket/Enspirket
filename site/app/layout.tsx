import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { loadConfig } from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/hooks/useCart";
import { ToastProvider } from "@/lib/hooks/useToast";
import PreviewBanner from "@/components/PreviewBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cfg = loadConfig();

export const metadata: Metadata = {
  title: {
    default: cfg.name,
    template: `%s | ${cfg.name}`,
  },
  description: cfg.tagline,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000"),
  openGraph: {
    type: "website",
    title: cfg.name,
    description: cfg.tagline,
    images: [{ url: cfg.heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: cfg.name,
    description: cfg.tagline,
    images: [cfg.heroImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

function hexToRgb(hex: string): string {
  const normalized = hex.replace(/^#/, "");
  const bigint = parseInt(normalized.length === 3
    ? normalized.split("").map((c) => c + c).join("")
    : normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r},${g},${b}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`:root{--color-primary:${hexToRgb(cfg.theme.primary)};--color-accent:${hexToRgb(cfg.theme.accent)};--color-bg:${hexToRgb(cfg.theme.background)};}`}</style>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <PreviewBanner />
        <ToastProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer cfg={cfg} />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
