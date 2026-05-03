import type { Metadata } from "next";
import "./globals.css";
import { getSiteSettings } from "@/app/actions/siteSettings";
import { urlFor } from "@/sanity/lib/image";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getSiteSettings();

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical: './',
    },
    verification: {
      google: SITE_CONFIG.googleVerification,
    },
    title: {
      template: `%s | ${settings?.title || SITE_CONFIG.name}`,
      default: settings?.title || `${SITE_CONFIG.name} - Tactical Medical & Emergency Solutions Expert`,
    },
    description: settings?.description || "Leading global provider of tactical medical and emergency solutions, offering TCCC-compliant tourniquets, first aid kits, training simulators and full-spectrum products.",
    keywords: settings?.keywords || [],
    openGraph: {
      type: 'website',
      siteName: SITE_CONFIG.name,
      locale: 'en_US',
      ...(settings?.ogImage && {
        images: [urlFor(settings.ogImage).width(1200).height(630).url()],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      site: CONTACT_INFO.social.twitter,
      creator: CONTACT_INFO.social.twitter,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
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

import JsonLd from '@/components/seo/JsonLd';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logo}`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_INFO.phone,
      contactType: 'customer service',
      areaServed: 'Global',
      availableLanguage: ['English', 'Chinese']
    },
    sameAs: [
      CONTACT_INFO.social.linkedin,
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.url}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <html lang="en" className={`${montserrat.variable} ${roboto.variable}`} suppressHydrationWarning>
      <head>
        {/* Preconnect to critical third-party origins */}
        {/* Google Fonts are handled by next/font (self-hosted), so no preconnect needed */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body suppressHydrationWarning>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
