import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import ContactChannels from './ContactChannels';
import styles from '@/app/(website)/contact/page.module.css';

export default function ContactVisual() {
    return (
        <div className={styles.visualSide}>
            <div className={styles.visualContent}>
                <div className={styles.brandBadge}>
                    <ShieldCheck size={16} />
                    <span>Global Tactical Medical Support</span>
                </div>

                <h1 className={styles.headline}>
                    Mission-Critical <br />
                    Response Ready.
                </h1>

                <p className={styles.subtext}>
                    Direct access to Laiteng Medical's specialized teams. Whether for government tenders, OEM partnerships, or clinical support, we respond within 24 hours.
                </p>

                <div className={styles.statsGrid}>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>50+</div>
                        <div className={styles.statLabel}>Countries Exported</div>
                    </div>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>ISO</div>
                        <div className={styles.statLabel}>13485 Certified</div>
                    </div>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>TCCC</div>
                        <div className={styles.statLabel}>Compliant</div>
                    </div>
                </div>

                {/* New Specialized Channels Grid */}
                <div style={{ marginTop: '20px' }}>
                    <h3 style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                        Quick Contact Channels
                    </h3>
                    <ContactChannels />
                </div>

                {/* Removed Testimonial Card to make space for Channels */}

                <div className={styles.contactDetails} style={{ marginTop: '32px' }}>
                    <div className={styles.contactLink}>
                        <MapPin size={18} />
                        <span style={{ fontSize: '13px', lineHeight: '1.4' }}>
                            Global HQ: No. 123 Industrial Park, Pudong, Shanghai, China
                        </span>
                    </div>
                </div>
            </div>

            {/* Background Pattern/Effect */}
            <div className={styles.bgPattern}></div>
        </div>
    );
}
