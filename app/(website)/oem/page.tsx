import { Metadata } from 'next';
import {
    Factory,
    Package,
    Palette,
    FileCheck,
    Clock,
    Shield,
    Award,
    ChevronRight,
    CheckCircle,
    Users,
    Truck,
    Settings
} from 'lucide-react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
    title: 'OEM & Private Label Manufacturing | Laiteng Medical',
    description: 'Partner with Laiteng for custom medical device manufacturing. ISO 13485 certified facility offering private label, custom formulations, and white-label hemostatic solutions.',
    keywords: ['OEM medical devices', 'private label manufacturing', 'custom hemostatic products', 'white label medical', 'contract manufacturing'],
};

// OEM capabilities
const capabilities = [
    {
        icon: Palette,
        title: 'Custom Branding',
        description: 'Full private label solutions with your branding, packaging design, and regulatory documentation.',
        features: ['Custom packaging', 'Brand labeling', 'Multi-language inserts']
    },
    {
        icon: Settings,
        title: 'Product Customization',
        description: 'Modify specifications to meet your exact requirements - sizes, formulations, and configurations.',
        features: ['Custom sizes', 'Modified formulations', 'Bespoke configurations']
    },
    {
        icon: FileCheck,
        title: 'Regulatory Support',
        description: 'Complete documentation packages for FDA, CE, and international market registrations.',
        features: ['510(k) support', 'CE technical files', 'Country-specific registration']
    },
    {
        icon: Truck,
        title: 'Fulfillment Services',
        description: 'Direct-to-customer shipping, inventory management, and logistics coordination.',
        features: ['Drop shipping', 'Inventory management', 'Global logistics']
    }
];

// Manufacturing stats
const stats = [
    { value: '50K+', label: 'Monthly Unit Capacity' },
    { value: '45', label: 'Days Typical Lead Time' },
    { value: '100+', label: 'SKUs Available' },
    { value: '30+', label: 'OEM Partners Worldwide' }
];

// Process steps
const processSteps = [
    { step: 1, title: 'Initial Consultation', description: 'Discuss your requirements, volumes, and specifications', duration: '1-2 days' },
    { step: 2, title: 'Product Development', description: 'Custom formulation, prototype creation, and testing', duration: '2-4 weeks' },
    { step: 3, title: 'Regulatory Preparation', description: 'Documentation, testing, and compliance review', duration: '4-8 weeks' },
    { step: 4, title: 'Sample Approval', description: 'Final samples for your review and sign-off', duration: '1 week' },
    { step: 5, title: 'Production Launch', description: 'Full-scale manufacturing with quality control', duration: 'Ongoing' }
];

// Certifications
const certifications = [
    { name: 'ISO 13485:2016', description: 'Medical Device Quality Management' },
    { name: 'ISO 9001:2015', description: 'Quality Management System' },
    { name: 'FDA Registered', description: 'U.S. FDA Facility Registration' },
    { name: 'CE Marking', description: 'European Conformity' },
    { name: 'GMP Certified', description: 'Good Manufacturing Practice' },
    { name: 'Class 100K Cleanroom', description: 'Controlled Environment' }
];

export default function OEMPage() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'OEM Services', url: `${siteUrl}/oem` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: 'OEM & Private Label Manufacturing | Laiteng Medical',
        description: 'Partner with Laiteng for custom medical device manufacturing.',
        url: `${siteUrl}/oem`
    });

    return (
        <div className={styles.container}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        <Factory size={16} />
                        Contract Manufacturing
                    </span>
                    <h1 className={styles.heroTitle}>
                        Your Vision,<br />Our Precision Manufacturing
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Partner with an ISO 13485-certified facility to bring your medical
                        device concepts to market. From custom hemostatic products to complete
                        private label solutions.
                    </p>
                    <div className={styles.heroCta}>
                        <Button href="/contact" variant="primary" size="lg">
                            Start Your Project
                            <ChevronRight size={18} />
                        </Button>
                        <Button href="#capabilities" variant="outline" size="lg">
                            Explore Capabilities
                        </Button>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className={styles.statsBar}>
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statItem}>
                            <div className={styles.statValue}>{stat.value}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Capabilities Section */}
            <section id="capabilities" className={styles.capabilitiesSection}>
                <div className={styles.sectionHeader}>
                    <h2>Full-Service OEM Capabilities</h2>
                    <p>Everything you need to launch your own medical product line</p>
                </div>
                <div className={styles.capabilitiesGrid}>
                    {capabilities.map((cap, index) => (
                        <div key={index} className={styles.capabilityCard}>
                            <div className={styles.capIcon}>
                                <cap.icon size={28} />
                            </div>
                            <h3>{cap.title}</h3>
                            <p>{cap.description}</p>
                            <ul className={styles.featureList}>
                                {cap.features.map((feature, i) => (
                                    <li key={i}>
                                        <CheckCircle size={16} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Process Section */}
            <section className={styles.processSection}>
                <div className={styles.sectionHeader}>
                    <h2>From Concept to Market</h2>
                    <p>Our streamlined OEM process ensures quality at every stage</p>
                </div>
                <div className={styles.processTimeline}>
                    {processSteps.map((step, index) => (
                        <div key={index} className={styles.processStep}>
                            <div className={styles.stepNumber}>{step.step}</div>
                            <div className={styles.stepContent}>
                                <h4>{step.title}</h4>
                                <p>{step.description}</p>
                                <span className={styles.stepDuration}>
                                    <Clock size={14} />
                                    {step.duration}
                                </span>
                            </div>
                            {index < processSteps.length - 1 && (
                                <div className={styles.stepConnector}></div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Certifications Section */}
            <section className={styles.certsSection}>
                <div className={styles.certsContent}>
                    <div className={styles.certsText}>
                        <Shield size={48} />
                        <h2>World-Class Quality Standards</h2>
                        <p>
                            Our manufacturing facility meets the most stringent international
                            quality and safety standards, ensuring your products are compliant
                            for global distribution.
                        </p>
                    </div>
                    <div className={styles.certsGrid}>
                        {certifications.map((cert, index) => (
                            <div key={index} className={styles.certBadge}>
                                <Award size={20} />
                                <div>
                                    <div className={styles.certName}>{cert.name}</div>
                                    <div className={styles.certDesc}>{cert.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className={styles.useCasesSection}>
                <div className={styles.sectionHeader}>
                    <h2>Who We Serve</h2>
                    <p>Trusted by organizations across the medical industry</p>
                </div>
                <div className={styles.useCasesGrid}>
                    <div className={styles.useCaseCard}>
                        <Package size={32} />
                        <h4>Medical Distributors</h4>
                        <p>Expand your product portfolio with private-label hemostatic solutions.</p>
                    </div>
                    <div className={styles.useCaseCard}>
                        <Users size={32} />
                        <h4>Defense Contractors</h4>
                        <p>TCCC-compliant products meeting military specifications and standards.</p>
                    </div>
                    <div className={styles.useCaseCard}>
                        <Factory size={32} />
                        <h4>Medical Device Companies</h4>
                        <p>White-label manufacturing to complement your existing product lines.</p>
                    </div>
                    <div className={styles.useCaseCard}>
                        <Shield size={32} />
                        <h4>Emergency Services</h4>
                        <p>Custom kits and bundles designed for your operational requirements.</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className={styles.ctaContent}>
                    <h2>Ready to Discuss Your OEM Project?</h2>
                    <p>
                        Our dedicated OEM team is ready to help you bring your product vision
                        to life. Get a custom quote and timeline for your project.
                    </p>
                    <div className={styles.ctaButtons}>
                        <Button href="/contact" variant="primary" size="lg">
                            Request OEM Consultation
                        </Button>
                        <Button href="/resources" variant="outlineDark" size="lg">
                            Download OEM Brochure
                        </Button>
                    </div>
                    <div className={styles.ctaNote}>
                        <CheckCircle size={16} />
                        Minimum order quantities as low as 500 units for select products
                    </div>
                </div>
            </section>
        </div>
    );
}
