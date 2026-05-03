import { Metadata } from 'next';
import {
    Activity,
    Clock,
    Globe,
    FileText,
    ChevronRight,
    Shield,
    Award,
    TrendingUp,
    Download,
    Users
} from 'lucide-react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';
import { client } from '@/sanity/lib/client';

export const metadata: Metadata = {
    title: 'Clinical Data & Evidence | Laiteng Medical',
    description: 'Evidence-based hemostatic solutions backed by clinical research. Explore our TCCC-compliant product efficacy data, research publications, and field performance metrics.',
    keywords: ['clinical data', 'hemostatic efficacy', 'TCCC research', 'tourniquet studies', 'hemorrhage control data'],
};

// --- Icon Mapping ---
const ICON_MAP: Record<string, any> = {
    Activity,
    Clock,
    Globe,
    TrendingUp,
    Shield,
    Award
};

// --- Default Data (Fallback) ---
const DEFAULT_METRICS = [
    {
        value: '<60s',
        label: 'Average Hemostasis Time',
        description: 'Time to achieve complete bleeding control',
        iconName: 'Clock',
        color: 'var(--color-link)'
    },
    {
        value: '98.7%',
        label: 'Field Success Rate',
        description: 'Documented in tactical medical operations',
        iconName: 'TrendingUp',
        color: 'var(--color-success)'
    },
    {
        value: '500K+',
        label: 'Units Deployed',
        description: 'Across 50+ countries worldwide',
        iconName: 'Globe',
        color: 'var(--color-primary)'
    },
    {
        value: '60%',
        label: 'Mortality Reduction',
        description: 'In preventable battlefield deaths',
        iconName: 'Activity',
        color: 'var(--color-error)'
    }
];

const DEFAULT_PUBLICATIONS = [
    {
        title: 'Comparative Efficacy of Hemostatic Agents in Hemorrhage Control',
        journal: 'Journal of Tactical Combat Casualty Care',
        year: '2024',
        finding: 'Chitosan-based hemostatic agents demonstrated 40% faster hemostasis compared to kaolin alternatives.',
        link: '#'
    },
    {
        title: 'Tourniquet Application in Pre-Hospital Settings: A Meta-Analysis',
        journal: 'Military Medicine',
        year: '2023',
        finding: 'Properly applied tourniquets reduced limb exsanguination mortality by 85%.',
        link: '#'
    },
    {
        title: 'Field Evaluation of Next-Generation Chest Seals',
        journal: 'Wilderness & Environmental Medicine',
        year: '2023',
        finding: 'Vented chest seals showed 95% success rate in managing tension pneumothorax.',
        link: '#'
    }
];

const DEFAULT_CERTS = [
    { name: 'FDA 510(k)', description: 'U.S. Medical Device Clearance' },
    { name: 'CE Mark', description: 'European Conformity' },
    { name: 'ISO 13485', description: 'Medical Device QMS' },
    { name: 'TCCC', description: 'CoTCCC Recommended' },
];

import { ClinicalPageData, ClinicalMetric, ClinicalPublication, ClinicalCertification } from '@/types/clinical';

// ... (imports remain)

// ... (ICON_MAP and DEFAULT constants remain)

async function getClinicalData(): Promise<ClinicalPageData | null> {
    try {
        const data = await client.fetch<ClinicalPageData>(`
      *[_type == "clinicalPage"][0] {
        title,
        hero,
        keyMetrics,
        publications,
        certifications
      }
    `, {}, { next: { revalidate: 60 } });
        return data;
    } catch (error) {
        console.error('Failed to fetch clinical data:', error);
        return null;
    }
}

export default async function ClinicalDataPage() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const cmsData = await getClinicalData();

    // Merge CMS data with defaults
    const heroTitle = cmsData?.hero?.title || 'Clinical Data You Can Trust';
    const heroSubtitle = cmsData?.hero?.subtitle || 'Our hemostatic products are backed by rigorous clinical research, real-world field data, and compliance with the highest international medical device standards.';
    const heroBadge = cmsData?.hero?.badge || 'Evidence-Based Solutions';

    const metrics: ClinicalMetric[] = cmsData?.keyMetrics?.map((m: any) => ({
        ...m,
        iconName: m.icon || 'Activity', // Handle legacy Sanity field name mismatch if any, though schema says 'icon'
        color: m.color || 'var(--color-primary)'
    })) || DEFAULT_METRICS;

    const publications: ClinicalPublication[] = cmsData?.publications || DEFAULT_PUBLICATIONS;
    const certifications: ClinicalCertification[] = cmsData?.certifications || DEFAULT_CERTS;

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Clinical Data', url: `${siteUrl}/clinical-data` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: cmsData?.title || 'Clinical Data & Evidence | Laiteng Medical',
        description: heroSubtitle,
        url: `${siteUrl}/clinical-data`
    });


    return (
        <div className={styles.container}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        <Activity size={16} />
                        {heroBadge}
                    </span>
                    <h1 className={styles.heroTitle}>
                        {heroTitle}
                    </h1>
                    <p className={styles.heroSubtitle}>
                        {heroSubtitle}
                    </p>
                    <div className={styles.heroCta}>
                        <Button href="/contact" variant="primary" size="lg" className={styles.btnRequest}>
                            <FileText size={18} />
                            Request Full Report
                        </Button>
                        <Button href="#publications" variant="outline" size="lg" className={styles.btnResearch}>
                            View Research
                            <ChevronRight size={18} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Key Metrics Grid */}
            <section className={styles.metricsSection}>
                <div className={styles.sectionHeader}>
                    <h2>Performance at a Glance</h2>
                    <p>Key efficacy indicators from clinical trials and field deployments</p>
                </div>
                <div className={styles.metricsGrid}>
                    {metrics.map((metric: ClinicalMetric, index: number) => {
                        const IconComponent = ICON_MAP[metric.iconName] || Activity;
                        return (
                            <div key={index} className={styles.metricCard}>
                                <div
                                    className={styles.metricIcon}
                                    style={{
                                        backgroundColor: `${metric.color}15`,
                                        color: metric.color
                                    }}
                                >
                                    <IconComponent size={24} />
                                </div>
                                <div className={styles.metricValue}>{metric.value}</div>
                                <div className={styles.metricLabel}>{metric.label}</div>
                                <div className={styles.metricDesc}>{metric.description}</div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Comparison Section (Static for now, complex to model) */}
            <section className={styles.comparisonSection}>
                <div className={styles.comparisonContent}>
                    <div className={styles.comparisonText}>
                        <h2>Why Our Hemostatic Agents Outperform</h2>
                        <p>
                            Independent laboratory testing and field evaluations consistently
                            demonstrate superior performance across key clinical parameters.
                        </p>
                        <ul className={styles.comparisonList}>
                            <li>
                                <Shield size={20} />
                                <span><strong>Faster Action:</strong> Chitosan technology achieves hemostasis in under 60 seconds</span>
                            </li>
                            <li>
                                <Shield size={20} />
                                <span><strong>Biocompatible:</strong> No adverse tissue reactions reported in clinical trials</span>
                            </li>
                            <li>
                                <Shield size={20} />
                                <span><strong>Longer Shelf Life:</strong> 5-year stability validated under accelerated aging conditions</span>
                            </li>
                            <li>
                                <Shield size={20} />
                                <span><strong>Easy Application:</strong> Intuitive design enables effective use with minimal training</span>
                            </li>
                        </ul>
                    </div>
                    <div className={styles.comparisonChart}>
                        <div className={styles.chartTitle}>Hemostasis Time Comparison</div>
                        <div className={styles.chartBars}>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Laiteng Chitosan</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ '--bar-width': '30%', '--bar-color': 'var(--color-success)' } as React.CSSProperties}></div>
                                </div>
                                <div className={styles.barValue}>48s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Competitor A</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ '--bar-width': '55%', '--bar-color': 'var(--color-warning)' } as React.CSSProperties}></div>
                                </div>
                                <div className={styles.barValue}>82s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Competitor B</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ '--bar-width': '70%', '--bar-color': 'var(--color-error)' } as React.CSSProperties}></div>
                                </div>
                                <div className={styles.barValue}>105s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Standard Gauze</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ '--bar-width': '100%', '--bar-color': 'var(--color-text-muted)' } as React.CSSProperties}></div>
                                </div>
                                <div className={styles.barValue}>150s+</div>
                            </div>
                        </div>
                        <div className={styles.chartNote}>*Based on standardized porcine hemorrhage model</div>
                    </div>
                </div>
            </section>

            {/* Publications Section */}
            <section id="publications" className={styles.publicationsSection}>
                <div className={styles.sectionHeader}>
                    <h2>Referenced Research</h2>
                    <p>Peer-reviewed studies supporting our product efficacy</p>
                </div>
                <div className={styles.publicationsGrid}>
                    {publications.map((pub: ClinicalPublication, index: number) => (
                        <article key={index} className={styles.publicationCard}>
                            <div className={styles.pubHeader}>
                                <FileText size={20} />
                                <span className={styles.pubYear}>{pub.year}</span>
                            </div>
                            <h3 className={styles.pubTitle}>{pub.title}</h3>
                            <div className={styles.pubJournal}>{pub.journal}</div>
                            <p className={styles.pubFinding}>
                                <strong>Key Finding:</strong> {pub.finding}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Certifications Section */}
            <section className={styles.certsSection}>
                <div className={styles.sectionHeader}>
                    <h2>Regulatory Compliance</h2>
                    <p>Meeting the highest international standards</p>
                </div>
                <div className={styles.certsGrid}>
                    {certifications.map((cert: ClinicalCertification, index: number) => (
                        <div key={index} className={styles.certCard}>
                            <Award size={32} />
                            <div className={styles.certName}>{cert.name}</div>
                            <div className={styles.certDesc}>{cert.description}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className={styles.ctaContent}>
                    <Users size={48} />
                    <h2>Need Detailed Clinical Documentation?</h2>
                    <p>
                        Our medical affairs team can provide comprehensive clinical dossiers,
                        regulatory documentation, and custom data packages for your evaluation.
                    </p>
                    <div className={styles.ctaButtons}>
                        <Button href="/contact" variant="primary" size="lg" className={styles.btnRequest}>
                            Contact Medical Affairs
                        </Button>
                        <Button href="/resources" variant="outline" size="lg" className={styles.btnResearch}>
                            <Download size={18} />
                            Download Product Catalog
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
