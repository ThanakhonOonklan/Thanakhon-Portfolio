import type { Metadata } from "next";
import { Anton, Inter, Sarabun } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers";
import { SITE_CONFIG } from "@/constants";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const anton = Anton({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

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
        className={`${anton.variable} ${inter.variable} ${sarabun.variable} bg-black text-white antialiased`}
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