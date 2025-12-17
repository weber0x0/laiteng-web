import type { Metadata } from "next";
import "./globals.css";
import { getSiteSettings } from "@/app/actions/siteSettings";
import { urlFor } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getSiteSettings();

  return {
    title: {
      template: `%s | ${settings?.title || '涞腾医疗 Laiteng Medical'}`,
      default: settings?.title || "涞腾医疗 Laiteng Medical - 战术医疗与急救解决方案专家",
    },
    description: settings?.description || "全球领先的战术医疗与急救解决方案提供商，提供符合TCCC标准的止血带、急救包、训练模拟器材等全谱系产品。",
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
    <html lang="en" className={`${montserrat.variable} ${roboto.variable}`}>
      <head>
        {/* Preconnect to critical third-party origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
