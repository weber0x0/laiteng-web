import Hero from "@/components/business/Hero";
import dynamic from 'next/dynamic';

// Critical components (Above the Fold) - Keep static
import TrustBar from "@/components/business/TrustBar";

// Lazy loaded components (Below the Fold)
const LogoWall = dynamic(() => import("@/components/business/LogoWall"));
const MissionSelector = dynamic(() => import("@/components/business/MissionSelector"));
const ClinicalEvidence = dynamic(() => import("@/components/business/ClinicalEvidence"));
const WhyChooseUs = dynamic(() => import("@/components/business/WhyChooseUs"));
const TechnologyPlatforms = dynamic(() => import("@/components/business/TechnologyPlatforms"));
const FeaturedProducts = dynamic(() => import("@/components/business/FeaturedProducts"));
const QualityAssurance = dynamic(() => import("@/components/business/QualityAssurance"));
const Testimonials = dynamic(() => import("@/components/business/Testimonials"));
const InfoHub = dynamic(() => import("@/components/business/InfoHub"));
const CTASection = dynamic(() => import("@/components/business/CTASection"));

import { Metadata } from "next";
import { generateOrganizationSchema } from "@/lib/seo/schema";
import { getSiteSettings } from "@/app/actions/siteSettings";
import { client } from "@/sanity/lib/client";

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getSiteSettings();
  return {
    // Use absolute to prevent template from being applied on homepage
    title: {
      absolute: settings?.title || "Laiteng Medical - Tactical Medical & Emergency Solutions Expert"
    },
    description: settings?.description,
  };
}

export default async function Home() {
  const schema = generateOrganizationSchema();

  // Default data to ensure graceful degradation
  const defaultHomepageData = {
    hero: {
      title: "Advanced Hemostatic Solutions<br />You Can Trust",
      subtitle: "From tourniquets to airway management, our TCCC-compliant products are trusted by military forces and emergency responders across 50+ countries.",
      ctaText: "Browse Products",
      ctaLink: "/products",
      backgroundImage: null
    },
    missions: undefined, // Component has built-in defaults
    clinicalEvidence: {
      title: "Clinically Proven Efficacy",
      stats: [
        { value: "60%", label: "Reduction in preventable deaths" },
        { value: "<60s", label: "Average hemostasis time" },
        { value: "100K+", label: "Units deployed globally" }
      ]
    },
    infoHub: {
      faqs: [],
      newsHighlights: []
    }
  };

  // Fetch Homepage Data with fallback
  let homepageData = defaultHomepageData;
  try {
    const fetchedData = await client.fetch(
      `*[_type == "homepage"][0]{
        hero,
        missions,
        clinicalEvidence,
        infoHub {
          faqs,
          newsHighlights
        }
      }`,
      {},
      { next: { revalidate: 300 } } // Cache homepage for 5 min
    );

    // Merge fetched data with defaults (fetched takes precedence)
    if (fetchedData) {
      homepageData = {
        hero: { ...defaultHomepageData.hero, ...fetchedData.hero },
        missions: fetchedData.missions || defaultHomepageData.missions,
        clinicalEvidence: { ...defaultHomepageData.clinicalEvidence, ...fetchedData.clinicalEvidence },
        infoHub: { ...defaultHomepageData.infoHub, ...fetchedData.infoHub }
      };
    }
  } catch (error) {
    console.error("Error fetching homepage data, using defaults:", error);
  }


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* 1. Hero */}
      <Hero
        title={homepageData?.hero?.title}
        subtitle={homepageData?.hero?.subtitle}
        ctaText={homepageData?.hero?.ctaText}
        ctaLink={homepageData?.hero?.ctaLink}
        backgroundImage={homepageData?.hero?.backgroundImage}
      />

      {/* 1.5 Trust Bar - Immediate Authority */}
      <TrustBar />

      {/* 2. Logo Wall - Trust Indicators */}
      <LogoWall />

      {/* 3. Use Cases / Mission Selector */}
      <MissionSelector missions={homepageData?.missions} />

      {/* 4. Proven Efficacy / Clinical Evidence */}
      <ClinicalEvidence
        title={homepageData?.clinicalEvidence?.title}
        stats={homepageData?.clinicalEvidence?.stats}
      />

      {/* 5. Why Choose Laiteng */}
      <WhyChooseUs />

      {/* 6. Technology Platforms */}
      <TechnologyPlatforms />

      {/* 7. Featured Products */}
      <FeaturedProducts />

      {/* 8. Quality Assurance */}
      <QualityAssurance />

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. FAQ */}
      <InfoHub
        faqs={homepageData?.infoHub?.faqs}
        news={homepageData?.infoHub?.newsHighlights}
      />

      {/* 11. Final CTA */}
      <CTASection />
    </>
  );
}

