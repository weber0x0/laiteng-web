import styles from './CTASection.module.css';
import Button from '@/components/ui/Button';
import { Phone, Mail, CheckCircle } from 'lucide-react';

export default function CTASection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Ready to Upgrade Your Medical Protocol?</h2>
                <p className={styles.desc}>
                    Our specialists provide customized solutions, free samples, and distributor pricing.
                </p>

                {/* Dual CTA */}
                <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
                    <Button href="/contact" className={styles.whiteBtn} size="lg">
                        <Mail size={18} style={{ marginRight: 8 }} />
                        Get Free Quote
                    </Button>
                    <Button href="tel:+86-400-xxx-xxxx" variant="outline" size="lg" style={{
                        background: 'transparent',
                        border: '2px solid white',
                        color: 'white'
                    }}>
                        <Phone size={18} style={{ marginRight: 8 }} />
                        Call Us
                    </Button>
                </div>

                {/* Trust Indicators */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 24,
                    flexWrap: 'wrap',
                    opacity: 0.9,
                    fontSize: 14
                }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <CheckCircle size={16} /> Free Samples Available
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <CheckCircle size={16} /> 30-Day Trial Period
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <CheckCircle size={16} /> Dedicated Account Manager
                    </span>
                </div>
            </div>
        </section>
    );
}
