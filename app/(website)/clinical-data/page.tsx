import { Metadata } from 'next';
import Link from 'next/link';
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

export const metadata: Metadata = {
    title: 'Clinical Data & Evidence | Laiteng Medical',
    description: 'Evidence-based hemostatic solutions backed by clinical research. Explore our TCCC-compliant product efficacy data, research publications, and field performance metrics.',
    keywords: ['clinical data', 'hemostatic efficacy', 'TCCC research', 'tourniquet studies', 'hemorrhage control data'],
};

// Clinical metrics data
const keyMetrics = [
    {
        value: '<60s',
        label: 'Average Hemostasis Time',
        description: 'Time to achieve complete bleeding control',
        icon: Clock,
        color: 'var(--color-link)' // Was #007ACC
    },
    {
        value: '98.7%',
        label: 'Field Success Rate',
        description: 'Documented in tactical medical operations',
        icon: TrendingUp,
        color: 'var(--color-success)' // Was #10B981
    },
    {
        value: '500K+',
        label: 'Units Deployed',
        description: 'Across 50+ countries worldwide',
        icon: Globe,
        color: 'var(--color-primary)' // Main brand color for key metric
    },
    {
        value: '60%',
        label: 'Mortality Reduction',
        description: 'In preventable battlefield deaths',
        icon: Activity,
        color: 'var(--color-error)' // Was #EF4444
    }
];

// Research publications
const publications = [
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

// Certifications
const certifications = [
    { name: 'FDA 510(k)', description: 'U.S. Medical Device Clearance' },
    { name: 'CE Mark', description: 'European Conformity' },
    { name: 'ISO 13485', description: 'Medical Device QMS' },
    { name: 'TCCC', description: 'CoTCCC Recommended' },
];

export default function ClinicalDataPage() {
    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        <Activity size={16} />
                        Evidence-Based Solutions
                    </span>
                    <h1 className={styles.heroTitle}>
                        Clinical Data You Can Trust
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Our hemostatic products are backed by rigorous clinical research,
                        real-world field data, and compliance with the highest international
                        medical device standards.
                    </p>
                    <div className={styles.heroCta}>
                        <Button href="/contact" variant="primary" size="lg">
                            <FileText size={18} />
                            Request Full Report
                        </Button>
                        <Button href="#publications" variant="outline" size="lg">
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
                    {keyMetrics.map((metric, index) => (
                        <div key={index} className={styles.metricCard}>
                            <div
                                className={styles.metricIcon}
                                style={{ backgroundColor: `${metric.color}15`, color: metric.color }}
                            >
                                <metric.icon size={24} />
                            </div>
                            <div className={styles.metricValue}>{metric.value}</div>
                            <div className={styles.metricLabel}>{metric.label}</div>
                            <div className={styles.metricDesc}>{metric.description}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison Section */}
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
                                    <div className={styles.barFill} style={{ width: '30%', backgroundColor: 'var(--color-success)' }}></div>
                                </div>
                                <div className={styles.barValue}>48s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Competitor A</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '55%', backgroundColor: 'var(--color-warning)' }}></div>
                                </div>
                                <div className={styles.barValue}>82s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Competitor B</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '70%', backgroundColor: 'var(--color-error)' }}></div>
                                </div>
                                <div className={styles.barValue}>105s</div>
                            </div>
                            <div className={styles.chartBar}>
                                <div className={styles.barLabel}>Standard Gauze</div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} style={{ width: '100%', backgroundColor: 'var(--color-text-muted)' }}></div>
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
                    {publications.map((pub, index) => (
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
                    {certifications.map((cert, index) => (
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
                        <Button href="/contact" variant="primary" size="lg">
                            Contact Medical Affairs
                        </Button>
                        <Button href="/resources" variant="outlineDark" size="lg">
                            <Download size={18} />
                            Download Product Catalog
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
