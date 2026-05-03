import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import styles from './page.module.css';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';
import TrustBar from '@/components/business/TrustBar';
import dynamic from 'next/dynamic';

const StatsCounter = dynamic(() => import('@/components/business/StatsCounter'));
const TeamSection = dynamic(() => import('@/components/business/TeamSection'));
import Button from '@/components/ui/Button';


// Placeholders for images (replace with Sanity data or optimized assets later)
const IMAGES = {
    hero: 'https://images.unsplash.com/photo-1542736667-06924666327d?q=80&w=2800&auto=format&fit=crop',
    story1: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop', // Surgeon
    story2: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop', // Meeting
    cert: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Hk3vK7yF70m5uYv7t1e6d3w8j5j2-x4-xg&s' // Placeholder logo
};

export const metadata: Metadata = {
    title: 'About Us - Laiteng Medical',
    description: 'We specialize in TCCC-compliant tactical medical solutions. Delivering hope in critical moments through innovation and reliability.',
    keywords: ['tactical medical', 'TCCC', 'emergency medicine', 'first aid', 'ISO 13485'],
    openGraph: {
        title: 'About Laiteng Medical - Professional Tactical Medical Solutions',
        description: 'Leading provider of TCCC-compliant tactical medical equipment and emergency solutions.',
        type: 'website',
    },
};

export default function AboutPage() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'About Us', url: `${siteUrl}/about` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: 'About Us - Laiteng Medical',
        description: 'Laiteng Medical specializes in TCCC-compliant tactical medical and emergency solutions.',
        url: `${siteUrl}/about`
    });

    return (
        <main>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />

            {/* 1. Hero Section (Redesigned) */}
            <section className={styles.hero}>
                <div className={styles.heroBg}>
                    <Image
                        src={IMAGES.hero}
                        alt="Tactical Medical Team"
                        fill
                        priority
                        style={{ objectFit: 'cover' }}
                        sizes="100vw"
                    />
                </div>
                <div className={styles.heroOverlay} />
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <span className={styles.label}>Since 2015</span>
                        <h1 className={styles.heroTitle}>In Critical Moments,<br />We Deliver Hope.</h1>
                        <p className={styles.heroSubtitle}>
                            Dedicated to advancing tactical combat casualty care (TCCC) through
                            innovative, reliable, and field-proven medical solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. Trust Bar */}
            <TrustBar />

            {/* 3. Zig-Zag Story Section */}
            <section className={styles.section}>
                <div className={styles.container}>
                    {/* Row 1: Who We Are */}
                    <div className={styles.storyRow}>
                        <div className={styles.storyContent}>
                            <h2>Engineering for Survival</h2>
                            <p>
                                Laiteng Medical is not just a manufacturer; we are a partner in survival.
                                Specializing in Tactical Combat Casualty Care (TCCC) and emergency rescue operations,
                                we understand that in the field, equipment failure is not an option.
                            </p>
                            <p>
                                Our R&D team works closely with frontline medics to develop solutions that address
                                the complex challenges of modern warfare, counter-terrorism, and disaster relief.
                            </p>
                            <Button href="/products">Explore Our Solutions</Button>
                        </div>
                        <div className={styles.imageWrapper}>
                            <Image src={IMAGES.story1} alt="Medical Engineering" fill style={{ objectFit: 'cover' }} />
                        </div>
                    </div>

                    {/* Row 2: Global Reach (Reverse) */}
                    <div className={`${styles.storyRow} ${styles.reverse}`}>
                        <div className={styles.storyContent}>
                            <h2>Global Standards, Proven Reliability</h2>
                            <p>
                                From Individual First Aid Kits (IFAK) to advanced life support systems,
                                our products are trusted by military, law enforcement, and emergency services
                                across more than 50 countries.
                            </p>
                            <p>
                                We strictly adhere to ISO 13485 standards, ensuring that every tourniquet,
                                bandage, and kit meets the highest international quality benchmarks.
                            </p>
                        </div>
                        <div className={styles.imageWrapper}>
                            <Image src={IMAGES.story2} alt="Global Meeting" fill style={{ objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>


            {/* 4. Stats Counter */}
            <StatsCounter />

            {/* 5. Team Section */}
            <TeamSection />

            {/* 6. Company Journey (Interactive Timeline) */}
            <section className={`${styles.section} ${styles.timelineSection}`}>

                <div className={styles.container}>
                    <div style={{ textAlign: 'center', marginBottom: 80 }}>
                        <h2 className={styles.sectionTitle} style={{ color: 'white' }}>Our Journey</h2>
                        <p className={styles.sectionSubtitle} style={{ color: '#94a3b8' }}>
                            A decade of innovation in tactical medicine.
                        </p>
                    </div>

                    <div className={styles.timeline}>
                        <TimelineItem year="2015" title="Foundation" desc="Laiteng Medical established with a mission to save lives." />
                        <TimelineItem year="2017" title="ISO Certification" desc="Achieved ISO 13485 Quality Management System certification." />
                        <TimelineItem year="2019" title="Global Expansion" desc="Expanded operations to serve 50+ countries worldwide." />
                        <TimelineItem year="2021" title="TCCC Compliance" desc="Full product line achieved CoTCCC guideline compliance." />
                        <TimelineItem year="2024" title="Innovation Award" desc="Recognized for Biodegradable Hemostatic Technology." />
                    </div>
                </div>
            </section>

            {/* 6. Certifications (Logo Wall) */}
            <section className={styles.section} style={{ background: '#f8fafc' }}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Certified Excellence</h2>
                    <p className={styles.sectionSubtitle}>
                        Manufactured to the strictest international standards.
                    </p>
                    <div className={styles.certGrid}>
                        {/* Replace with actual SVG/PNG logos */}
                        <CertItem label="ISO 13485" />
                        <CertItem label="CE Approved" />
                        <CertItem label="FDA Registered" />
                        <CertItem label="TCCC Compliant" />
                    </div>
                </div>
            </section>

            {/* 7. Final CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.ctaBg} />
                <div className={styles.container} style={{ position: 'relative', zIndex: 2 }}>
                    <h2 className={styles.ctaTitle}>Ready to Equip Your Team?</h2>
                    <p className={styles.ctaSubtitle}>
                        Get a custom quote for bulk orders or discuss specific tactical requirements with our specialists.
                    </p>
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                        <Button href="/contact" variant="primary" size="lg">
                            Get Quote Now
                        </Button>
                        <Button href="/products" variant="outlineLight" size="lg">
                            View Catalog
                        </Button>
                    </div>
                </div>
            </section>
        </main >
    );
}

// Helper Components
function TimelineItem({ year, title, desc }: { year: string, title: string, desc: string }) {
    return (
        <div className={styles.timelineItem}>
            <div className={styles.yearBubble}>{year}</div>
            <div className={styles.timelineContent}>
                <h3 className={styles.milestoneTitle}>{title}</h3>
                <p className={styles.milestoneDesc}>{desc}</p>
            </div>
        </div>
    );
}

function CertItem({ label }: { label: string }) {
    return (
        <div className={styles.certItem}>
            <div style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: 'white',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#64748b'
            }}>
                {/* Logo Placeholder */}
                {label.split(' ')[0]}
            </div>
            <span style={{ fontWeight: 600, color: '#475569' }}>{label}</span>
        </div>
    );
}
