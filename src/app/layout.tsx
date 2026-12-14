import type { Metadata } from "next";
import { Allura, Anton, Bodoni_Moda, Crimson_Pro, Inter, Noto_Sans_JP, Sarabun } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers";
import { SITE_CONFIG } from "@/constants";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Japanese glyph fallback for Anton/Inter (they have no kana/kanji); loads only when needed.
const notoJp = Noto_Sans_JP({
  variable: "--font-jp",
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

// Hero-only faces: high-contrast display serif, text serif and signature script.
const bodoni = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const crimson = Crimson_Pro({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], display: "swap" });
const allura = Allura({ variable: "--font-script", subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Thanakhon Oonklan | Full Stack Developer',
  description: SITE_CONFIG.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_CONFIG.title,
    title: 'Thanakhon Oonklan | Full Stack Developer',
    description: SITE_CONFIG.description,
    locale: 'en_US',
    images: [
      {
        url: '/images/profile/profile-3.jpg',
        width: 600,
        height: 800,
        alt: 'Thanakhon Oonklan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thanakhon Oonklan | Full Stack Developer',
    description: SITE_CONFIG.description,
    images: ['/images/profile/profile-3.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${anton.variable} ${inter.variable} ${sarabun.variable} ${notoJp.variable} ${bodoni.variable} ${crimson.variable} ${allura.variable} bg-black text-white antialiased`}
        suppressHydrationWarning
      >
        <AppProviders>
          {children}
        </AppProviders>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}