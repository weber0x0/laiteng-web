import { ShieldCheck, Mail, Phone } from 'lucide-react';
import styles from '@/app/(website)/contact/page.module.css';

export default function ContactVisual() {
    return (
        <div className={styles.visualSide}>
            <div className={styles.visualContent}>
                <div className={styles.brandBadge}>
                    <ShieldCheck size={16} />
                    <span>Official Protocol Partner</span>
                </div>

                <h1 className={styles.headline}>
                    Ready to Upgrade Your <br />
                    Medical Capabilities?
                </h1>

                <p className={styles.subtext}>
                    Join 500+ defense agencies and healthcare providers who trust Laiteng for critical hemostatic solutions.
                </p>

                <div className={styles.statsGrid}>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>50+</div>
                        <div className={styles.statLabel}>Countries Exported</div>
                    </div>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>48h</div>
                        <div className={styles.statLabel}>Average Response</div>
                    </div>
                    <div className={styles.statBox}>
                        <div className={styles.statValue}>100%</div>
                        <div className={styles.statLabel}>Compliance Rate</div>
                    </div>
                </div>

                {/* "Human" Element Card */}
                <div className={styles.testimonialCard}>
                    <div className={styles.quoteIcon}>"</div>
                    <p className={styles.testimonialText}>
                        We don't just sell products; we build long-term supply safety nets for our partners. I personally review every partnership request.
                    </p>
                    <div className={styles.testimonialAuthor}>
                        <div className={styles.avatarPlaceholder}>M</div>
                        <div>
                            <strong>Michael Wu</strong>
                            <span>Head of Global Sales</span>
                        </div>
                    </div>
                </div>

                <div className={styles.contactDetails}>
                    <a href="mailto:sales@laitengmed.com" className={styles.contactLink}>
                        <Mail size={18} /> sales@laitengmed.com
                    </a>
                    <a href="tel:+8618621558899" className={styles.contactLink}>
                        <Phone size={18} /> +86 186 2155 8899
                    </a>
                </div>
            </div>

            {/* Background Pattern/Effect */}
            <div className={styles.bgPattern}></div>
        </div>
    );
}
