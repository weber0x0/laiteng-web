import styles from './Hero.module.css';
import Button from '@/components/ui/Button';
import { Play, CheckCircle } from 'lucide-react';
import { urlFor } from '@/sanity/lib/image';
import HeroStats from '@/components/business/hero/HeroStats';
import Image from 'next/image';
import type { SanityImageAsset } from '@/lib/utils/imageHelper';

export interface HeroProps {
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
    backgroundImage?: SanityImageAsset | null;
}

export default function Hero({ title, subtitle, ctaText, ctaLink, backgroundImage }: HeroProps) {
    // Generate background image URL if available
    const bgImageUrl = backgroundImage
        ? urlFor(backgroundImage).width(1920).height(1080).quality(85).url()
        : null;

    return (
        <section className={styles.hero}>
            {/* Background: Image or Gradient */}
            {bgImageUrl ? (
                <Image
                    src={bgImageUrl}
                    alt=""
                    fill
                    priority
                    className={styles.bgImage}
                    sizes="100vw"
                />
            ) : (
                <div className={styles.bgGradient} />
            )}

            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Left: Content */}
                    <div className={styles.contentWrapper}>
                        {/* Trust Badge */}
                        <span className={styles.tag}>
                            <CheckCircle size={16} className={styles.tagIcon} />
                            TCCC Certified Supplier · CE/FDA Approved
                        </span>
                        <div>
                            <h1 className={styles.title}>
                                {title ? (
                                    /* If title contains actual HTML tags from CMS, we should use a sanitizer.
                                       If it's just text, render directly.
                                       For now, let's assume it might have <br/>. */
                                    title.split('<br />').map((part, index, arr) => (
                                        <span key={index}>
                                            {part}
                                            {index < arr.length - 1 && <br />}
                                        </span>
                                    ))
                                ) : (
                                    <>Advanced Hemostatic<br />Solutions You Can Trust</>
                                )}
                            </h1>
                        </div>
                        <p className={`${styles.subtitle} animate-fade-up`}>
                            {subtitle || 'From tourniquets to airway management, we deliver clinically proven solutions for military, EMS, and surgical applications. Trusted in 50+ countries.'}
                        </p>

                        {/* Dual CTA - Low + High Commitment */}
                        <div className={`${styles.ctaWrapper} animate-fade-up delay-100`}>
                            <Button href="/products" variant="primary" size="lg">
                                {ctaText || "Browse Products"}
                            </Button>
                            <Button href="/contact" variant="outlineDark" size="lg">
                                <Play size={18} className={styles.buttonIcon} />
                                Get Free Quote
                            </Button>
                        </div>

                        {/* Trust Indicators */}
                        <div className={`${styles.trustIndicators} animate-fade-up delay-200`}>
                            <span className={styles.trustItem}>
                                <CheckCircle size={16} className={styles.trustIcon} /> Free Samples
                            </span>
                            <span className={styles.trustItem}>
                                <CheckCircle size={16} className={styles.trustIcon} /> Dedicated Account Manager
                            </span>
                            <span className={styles.trustItem}>
                                <CheckCircle size={16} className={styles.trustIcon} /> 48h Response
                            </span>
                        </div>
                    </div>

                    {/* Right: Visual/Stats */}
                    <HeroStats />
                </div>
            </div>
        </section>
    );
}
