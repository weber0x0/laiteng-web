"use client";

import styles from './page.module.css';
import MapEmbed from '@/components/ui/MapEmbed';
import ContactForm from '@/components/business/contact/ContactForm';
import ContactChannels from '@/components/business/contact/ContactChannels';
import { ShieldCheck, Earth, CheckCircle, Clock, ShoppingCart, GraduationCap } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className={styles.container}>
            {/* 1. Full Width Hero */}
            <section className={styles.heroSection}>
                <div className={styles.heroBgPattern}></div>
                <div className={styles.heroContent}>
                    <div className={styles.heroBadge}>
                        <ShieldCheck size={16} />
                        <span>Global Tactical Support</span>
                    </div>
                    <h1 className={styles.heroTitle}>
                        Mission-Critical <br />
                        Response Ready.
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Direct access to Laiteng Medical's specialized teams. Whether for government tenders, OEM partnerships, or clinical support, we respond within 24 hours.
                    </p>
                </div>
            </section>

            {/* 2. Department Cards (Overlap) */}
            <section className={styles.cardsSection}>
                <ContactChannels />
            </section>

            {/* 3. Global Trust Strip (V3 Enhanced) */}
            <div className={styles.trustStrip}>
                <div className={styles.trustGrid}>
                    <div className={styles.trustItem}>
                        <Earth size={32} />
                        <div className={styles.trustText}>
                            <strong>20+</strong>
                            <span>Countries Served</span>
                        </div>
                    </div>
                    <div className={styles.trustItem}>
                        <ShieldCheck size={32} />
                        <div className={styles.trustText}>
                            <strong>TCCC</strong>
                            <span>Guidelines Compliant</span>
                        </div>
                    </div>
                    <div className={styles.trustItem}>
                        <CheckCircle size={32} />
                        <div className={styles.trustText}>
                            <strong>ISO / CE</strong>
                            <span>Quality Certified</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Smart Contact Form */}
            <section className={styles.formSection}>
                <div className={styles.formWrapper}>
                    <div className={styles.formHeader}>
                        <h2>Tell us about your project</h2>
                        <p>We'll connect you with the right specialist based on your needs.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            {/* 5. FAQ Section (Expanded) */}
            <section className={styles.faqSection}>
                <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <Clock size={20} className={styles.faqIcon} />
                        How quickly can I expect a response?
                    </div>
                    <p className={styles.faqAnswer}>
                        Our expert team typically reviews inquiries and responds within one business day (often within hours) with initial solutions or questions to clarify your needs.
                    </p>
                </div>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <ShoppingCart size={20} className={styles.faqIcon} />
                        Do you support small batch or individual purchases?
                    </div>
                    <p className={styles.faqAnswer}>
                        Yes. We support diverse mission needs, from individual operators and small teams to large-scale agency procurement. Please specify your volume in the form.
                    </p>
                </div>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <GraduationCap size={20} className={styles.faqIcon} />
                        Do you offer product training?
                    </div>
                    <p className={styles.faqAnswer}>
                        Absolutely. We provide online and offline training resources for select products and kits to ensure effective field application. Mention this in your requirements.
                    </p>
                </div>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <Earth size={20} className={styles.faqIcon} />
                        Do you ship internationally?
                    </div>
                    <p className={styles.faqAnswer}>
                        Yes, we ship to 50+ countries worldwide. Shipping costs are calculated based on destination, weight, and urgency. We offer DHL, FedEx, and sea freight options.
                    </p>
                </div>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <ShieldCheck size={20} className={styles.faqIcon} />
                        What certifications do your products have?
                    </div>
                    <p className={styles.faqAnswer}>
                        Our products meet international standards including CE, FDA 510(k), ISO 13485, and comply with TCCC (Tactical Combat Casualty Care) guidelines.
                    </p>
                </div>

                <div className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                        <CheckCircle size={20} className={styles.faqIcon} />
                        What is the minimum order quantity (MOQ)?
                    </div>
                    <p className={styles.faqAnswer}>
                        MOQ varies by product. For most items, we accept orders starting from 10 units. For OEM/custom products, please contact us for specific requirements.
                    </p>
                </div>
            </section>

            {/* Map Section - Compact */}
            <div style={{ padding: '0 0 40px', background: 'var(--color-bg-light)' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ background: 'white', padding: '8px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)' }}>
                        <div style={{ height: '180px', borderRadius: '8px', overflow: 'hidden' }}>
                            <MapEmbed
                                address="Laiteng Medical Headquarters, Shanghai, China"
                                lat={31.2304}
                                lng={121.4737}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
