import type { Metadata } from "next";
import "./globals.css";
import { getSiteSettings } from "@/app/actions/siteSettings";
import { urlFor } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getSiteSettings();

  return {
    title: {
      template: `%s | ${settings?.title || 'Laiteng Medical'}`,
      default: settings?.title || "Laiteng Medical - Tactical Medical & Emergency Solutions Expert",
    },
    description: settings?.description || "Leading global provider of tactical medical and emergency solutions, offering TCCC-compliant tourniquets, first aid kits, training simulators and full-spectrum products.",
    keywords: settings?.keywords || [],
    openGraph: settings?.ogImage ? {
      images: [urlFor(settings.ogImage).width(1200).height(630).url()],
    } : undefined,
    robots: {
      index: true,
      follow: true,
    },
  };
}

import { Montserrat, Roboto } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

import Analytics from '@/components/Analytics';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${roboto.variable}`} suppressHydrationWarning>
      <head>
        {/* Preconnect to critical third-party origins */}
        {/* Google Fonts are handled by next/font (self-hosted), so no preconnect needed */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body suppressHydrationWarning>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
