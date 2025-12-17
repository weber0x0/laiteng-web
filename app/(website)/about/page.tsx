import { Metadata } from 'next';
import { Shield, Heart, Globe } from 'lucide-react';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'About Us - Laiteng Medical',
    description: 'Laiteng Medical specializes in TCCC-compliant tactical medical and emergency solutions for high-risk environments worldwide. We deliver hope in critical moments.',
    keywords: ['tactical medical', 'TCCC', 'emergency medicine', 'first aid', 'combat casualty care', 'hemostatic products'],
    openGraph: {
        title: 'About Laiteng Medical - Professional Tactical Medical Solutions',
        description: 'Leading provider of TCCC-compliant tactical medical equipment and emergency solutions.',
        type: 'website',
    },
};

export default function AboutPage() {
    return (
        <div>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>Protecting Lives, Professional Excellence</h1>
                        <p className={styles.heroSubtitle}>
                            Laiteng Medical is committed to providing world-class TCCC-compliant tactical medical and emergency solutions for high-risk environments globally.
                        </p>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.introGrid}>
                        <div className={styles.introText}>
                            <h2 className={styles.sectionTitleLeft}>About Laiteng Medical</h2>
                            <p>
                                Laiteng Medical is a professional solutions provider specializing in Tactical Combat Casualty Care (TCCC) and emergency rescue operations. We deeply understand the complex challenges in modern warfare, counter-terrorism operations, and disaster relief, and are dedicated to improving survival rates for frontline personnel through innovative medical equipment and training systems.
                            </p>
                            <p>
                                As an industry leader, we not only provide high-quality first aid equipment but also deliver comprehensive tactical medical systems. From Individual First Aid Kits (IFAK) to advanced life support systems, our products are widely used in military, law enforcement, firefighting, and various emergency rescue organizations.
                            </p>
                            <p>
                                &quot;In Critical Moments, We Deliver Hope.&quot; — This is our core promise.
                            </p>
                        </div>
                        <div
                            className={styles.introImage}
                            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop")' }}
                        />
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className={`${styles.section} ${styles.missionSection}`}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Mission & Values</h2>
                    <div className={styles.missionGrid}>
                        <div className={styles.missionCard}>
                            <Shield size={48} className={styles.missionIcon} />
                            <h3 className={styles.missionTitle}>Professional Standards</h3>
                            <p className={styles.missionDesc}>
                                Strictly adhering to TCCC (Tactical Combat Casualty Care) guidelines, ensuring every piece of equipment performs reliably in extreme environments.
                            </p>
                        </div>
                        <div className={styles.missionCard}>
                            <Heart size={48} className={styles.missionIcon} />
                            <h3 className={styles.missionTitle}>Life First</h3>
                            <p className={styles.missionDesc}>
                                Every design detail stems from our reverence for life, committed to providing the most effective interventions during the golden rescue window.
                            </p>
                        </div>
                        <div className={styles.missionCard}>
                            <Globe size={48} className={styles.missionIcon} />
                            <h3 className={styles.missionTitle}>Global Vision</h3>
                            <p className={styles.missionDesc}>
                                Integrating global supply chains and technical resources to provide customers with world-class tactical medical products and services.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company History Timeline */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Journey</h2>
                    <p className={styles.sectionSubtitle}>
                        Key milestones in our commitment to advancing tactical medical solutions.
                    </p>
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2015</div>
                            <div className={styles.timelineContent}>
                                <h4 className={styles.timelineTitle}>Company Founded</h4>
                                <p className={styles.timelineDesc}>
                                    Laiteng Medical was established with a mission to provide professional tactical medical solutions for high-risk environments.
                                </p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2017</div>
                            <div className={styles.timelineContent}>
                                <h4 className={styles.timelineTitle}>ISO 13485 Certified</h4>
                                <p className={styles.timelineDesc}>
                                    Achieved ISO 13485 certification for medical device quality management systems.
                                </p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2019</div>
                            <div className={styles.timelineContent}>
                                <h4 className={styles.timelineTitle}>International Expansion</h4>
                                <p className={styles.timelineDesc}>
                                    Expanded to serve military and law enforcement agencies across 50+ countries worldwide.
                                </p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2021</div>
                            <div className={styles.timelineContent}>
                                <h4 className={styles.timelineTitle}>TCCC Compliance</h4>
                                <p className={styles.timelineDesc}>
                                    Product line achieved full compliance with Committee on Tactical Combat Casualty Care (CoTCCC) guidelines.
                                </p>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineYear}>2023</div>
                            <div className={styles.timelineContent}>
                                <h4 className={styles.timelineTitle}>Innovation Award</h4>
                                <p className={styles.timelineDesc}>
                                    Recognized for innovation in biodegradable hemostatic technology at the International Medical Devices Conference.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Certifications & Qualifications</h2>
                    <p className={styles.sectionSubtitle}>
                        Our production and quality management systems strictly comply with international standards, ensuring product safety and effectiveness.
                    </p>
                    <div className={styles.certGrid}>
                        <div className={styles.certItem}>
                            <div className={styles.certBadge}>ISO 13485</div>
                            <span>Medical Device Quality Management</span>
                        </div>
                        <div className={styles.certItem}>
                            <div className={styles.certBadge}>CE</div>
                            <span>European CE Certification</span>
                        </div>
                        <div className={styles.certItem}>
                            <div className={styles.certBadge}>FDA</div>
                            <span>US FDA Registration</span>
                        </div>
                        <div className={styles.certItem}>
                            <div className={styles.certBadge}>TCCC</div>
                            <span>TCCC Compliant</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
