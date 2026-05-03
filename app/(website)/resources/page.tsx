import { Metadata } from 'next';
import Link from 'next/link';
import {
    FileText,
    Video,
    BookOpen,
    Download,
    ChevronRight,
    Mail,
    GraduationCap,
    FileSpreadsheet,
    Clock,
    ExternalLink
} from 'lucide-react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
    title: 'Resources & Downloads | Laiteng Medical',
    description: 'Access product catalogs, training materials, clinical guidelines, and industry resources. Download technical specifications and stay updated with medical industry news.',
    keywords: ['medical resources', 'product catalog', 'training materials', 'clinical guidelines', 'hemostatic training'],
};

// Resource categories
const resourceCategories = [
    {
        icon: FileText,
        title: 'Product Catalogs',
        description: 'Comprehensive product listings with specifications',
        color: 'var(--color-link)',
        resources: [
            { name: 'Complete Product Catalog 2024', format: 'PDF', size: '12.4 MB' },
            { name: 'Hemostatic Products Brochure', format: 'PDF', size: '4.2 MB' },
            { name: 'Tourniquets & Accessories', format: 'PDF', size: '3.8 MB' },
        ]
    },
    {
        icon: Video,
        title: 'Training Videos',
        description: 'Application guides and best practices',
        color: 'var(--color-error)',
        resources: [
            { name: 'Tourniquet Application Masterclass', format: 'Video', duration: '15 min' },
            { name: 'Hemostatic Gauze Usage Guide', format: 'Video', duration: '8 min' },
            { name: 'Chest Seal Application', format: 'Video', duration: '12 min' },
        ]
    },
    {
        icon: BookOpen,
        title: 'Clinical Guidelines',
        description: 'Evidence-based protocols and standards',
        color: 'var(--color-success)',
        resources: [
            { name: 'TCCC Guidelines Summary', format: 'PDF', size: '2.1 MB' },
            { name: 'Hemorrhage Control Protocol', format: 'PDF', size: '1.8 MB' },
            { name: 'Pre-Hospital Trauma Care', format: 'PDF', size: '3.2 MB' },
        ]
    },
    {
        icon: FileSpreadsheet,
        title: 'Technical Data',
        description: 'Specifications and compliance documents',
        color: 'var(--color-primary)', // Replaced purple #8B5CF6 with primary blue
        resources: [
            { name: 'Product Specifications Sheet', format: 'Excel', size: '890 KB' },
            { name: 'Safety Data Sheets (SDS)', format: 'PDF', size: '5.4 MB' },
            { name: 'Regulatory Compliance Summary', format: 'PDF', size: '1.2 MB' },
        ]
    }
];

// Featured resources
const featuredResources = [
    {
        title: 'TCCC Quick Reference Card',
        description: 'Pocket-sized guide for tactical combat casualty care protocols.',
        downloads: '12,450+',
        isNew: true
    },
    {
        title: '2024 Product Catalog',
        description: 'Complete product lineup with specifications, certifications, and ordering info.',
        downloads: '8,200+',
        isNew: true
    },
    {
        title: 'Hemorrhage Control Training Deck',
        description: 'Comprehensive slide deck for instructor-led training sessions.',
        downloads: '5,100+',
        isNew: false
    }
];

// News/articles
const latestNews = [
    {
        title: 'FDA Clears New Generation Chitosan Hemostatic Dressing',
        date: 'Dec 2024',
        category: 'Regulatory',
        excerpt: 'Laiteng Medical receives FDA 510(k) clearance for advanced hemostatic technology.'
    },
    {
        title: 'Understanding TCCC Guidelines: 2024 Updates',
        date: 'Nov 2024',
        category: 'Education',
        excerpt: 'Key changes in the latest Committee on Tactical Combat Casualty Care recommendations.'
    },
    {
        title: 'Expanding Global Distribution Network',
        date: 'Oct 2024',
        category: 'Company News',
        excerpt: 'New distribution partnerships in Europe and Middle East markets.'
    }
];

export default function ResourcesPage() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Resources', url: `${siteUrl}/resources` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: 'Resources & Downloads | Laiteng Medical',
        description: 'Access product catalogs, training materials, and clinical guidelines.',
        url: `${siteUrl}/resources`
    });

    return (
        <div className={styles.container}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        <BookOpen size={16} />
                        Knowledge Hub
                    </span>
                    <h1 className={styles.heroTitle}>
                        Resources for Medical Professionals
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Access product catalogs, training materials, clinical guidelines,
                        and technical documentation to support your medical operations.
                    </p>
                    <div className={styles.searchBox}>
                        <input
                            type="text"
                            placeholder="Search resources..."
                            className={styles.searchInput}
                        />
                        <Button variant="primary" size="md">
                            Search
                        </Button>
                    </div>
                </div>
            </section>

            {/* Resource Categories */}
            <section className={styles.categoriesSection}>
                <div className={styles.categoriesGrid}>
                    {resourceCategories.map((category, index) => (
                        <div key={index} className={styles.categoryCard}>
                            <div className={styles.categoryHeader}>
                                <div
                                    className={styles.categoryIcon}
                                    style={{ backgroundColor: `${category.color}15`, color: category.color }}
                                >
                                    <category.icon size={24} />
                                </div>
                                <div>
                                    <h3>{category.title}</h3>
                                    <p>{category.description}</p>
                                </div>
                            </div>
                            <ul className={styles.resourceList}>
                                {category.resources.map((resource, i) => (
                                    <li key={i} className={styles.resourceItem}>
                                        <div className={styles.resourceInfo}>
                                            <span className={styles.resourceName}>{resource.name}</span>
                                            <span className={styles.resourceMeta}>
                                                {resource.format} • {'size' in resource ? resource.size : resource.duration}
                                            </span>
                                        </div>
                                        <button className={styles.downloadBtn}>
                                            <Download size={16} />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <Link href="/contact" className={styles.categoryLink}>
                                Request Access <ChevronRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Resources */}
            <section className={styles.featuredSection}>
                <div className={styles.sectionHeader}>
                    <h2>Most Popular Downloads</h2>
                    <p>Resources frequently accessed by our community</p>
                </div>
                <div className={styles.featuredGrid}>
                    {featuredResources.map((resource, index) => (
                        <div key={index} className={styles.featuredCard}>
                            {resource.isNew && (
                                <span className={styles.newBadge}>New</span>
                            )}
                            <FileText size={32} />
                            <h4>{resource.title}</h4>
                            <p>{resource.description}</p>
                            <div className={styles.downloadCount}>
                                <Download size={14} />
                                {resource.downloads} downloads
                            </div>
                            <Button variant="outline" size="sm" className={styles.featuredBtn}>
                                Download Now
                            </Button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter Section */}
            <section className={styles.newsletterSection}>
                <div className={styles.newsletterContent}>
                    <div className={styles.newsletterText}>
                        <Mail size={48} />
                        <h2>Stay Informed</h2>
                        <p>
                            Subscribe to receive the latest product updates, clinical research,
                            and industry news directly in your inbox.
                        </p>
                    </div>
                    <form className={styles.newsletterForm}>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className={styles.emailInput}
                        />
                        <Button variant="primary" size="lg">
                            Subscribe
                        </Button>
                    </form>
                    <p className={styles.privacyNote}>
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </section>

            {/* Latest News */}
            <section className={styles.newsSection}>
                <div className={styles.sectionHeader}>
                    <h2>Latest Updates</h2>
                    <p>News, articles, and industry insights</p>
                </div>
                <div className={styles.newsGrid}>
                    {latestNews.map((news, index) => (
                        <article key={index} className={styles.newsCard}>
                            <div className={styles.newsHeader}>
                                <span className={styles.newsCategory}>{news.category}</span>
                                <span className={styles.newsDate}>
                                    <Clock size={14} />
                                    {news.date}
                                </span>
                            </div>
                            <h4>{news.title}</h4>
                            <p>{news.excerpt}</p>
                            <Link href="/blog" className={styles.newsLink}>
                                Read More <ExternalLink size={14} />
                            </Link>
                        </article>
                    ))}
                </div>
                <div className={styles.viewAllWrapper}>
                    <Button href="/blog" variant="outline" size="md">
                        View All Articles
                        <ChevronRight size={18} />
                    </Button>
                </div>
            </section>

            {/* Training CTA */}
            <section className={styles.trainingSection}>
                <div className={styles.trainingContent}>
                    <GraduationCap size={56} />
                    <h2>Need Custom Training?</h2>
                    <p>
                        Our medical training team can develop customized courses for your
                        organization, covering product usage, TCCC protocols, and emergency
                        response procedures.
                    </p>
                    <Button href="/contact" variant="primary" size="lg">
                        Inquire About Training Programs
                    </Button>
                </div>
            </section>
        </div>
    );
}
