import ScrollReveal from '../ui/ScrollReveal';
import styles from './LogoWall.module.css';
import { Shield, Award, Globe, Users } from 'lucide-react';

const partners = [
    { country: 'Ukraine', flag: '🇺🇦' },
    { country: 'Poland', flag: '🇵🇱' },
    { country: 'Saudi Arabia', flag: '🇸🇦' },
    { country: 'Malaysia', flag: '🇲🇾' },
    { country: 'USA', flag: '🇺🇸' },
    { country: 'Germany', flag: '🇩🇪' },
];

const stats = [
    { icon: Users, value: '500+', label: 'Clients Served' },
    { icon: Globe, value: '50+', label: 'Countries' },
    { icon: Award, value: '98%', label: 'Satisfaction Rate' },
    { icon: Shield, value: '10+', label: 'Certifications' },
];

export default function LogoWall() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Prominent Stats */}
                <ScrollReveal>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 48,
                        marginBottom: 40,
                        flexWrap: 'wrap'
                    }}>
                        {stats.map((stat, i) => (
                            <div key={i} style={{ textAlign: 'center' }}>
                                <stat.icon size={24} style={{ marginBottom: 8, opacity: 0.6 }} />
                                <div style={{ fontSize: 32, fontWeight: 700, color: '#1a365d' }}>{stat.value}</div>
                                <div style={{ fontSize: 14, color: '#64748b' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>

                <ScrollReveal>
                    <h2 className={styles.title}>Trusted by Defense & Medical Agencies Worldwide</h2>
                </ScrollReveal>

                <div className={styles.grid}>
                    {partners.map((p, i) => {
                        const delay = (Math.min((i + 1) * 100, 500)) as 100 | 200 | 300 | 400 | 500;
                        return (
                            <ScrollReveal key={i} delay={delay} width="auto">
                                <div className={styles.item}>
                                    <span className={styles.flag}>{p.flag}</span>
                                    <span className={styles.country}>{p.country}</span>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>

                {/* Certification Badges */}
                <ScrollReveal delay={500}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 24,
                        marginTop: 32,
                        flexWrap: 'wrap'
                    }}>
                        {['CE', 'FDA', 'ISO 13485', 'TCCC'].map((cert) => (
                            <span key={cert} style={{
                                padding: '8px 16px',
                                background: 'rgba(26, 54, 93, 0.05)',
                                borderRadius: 20,
                                fontSize: 13,
                                fontWeight: 600,
                                color: '#1a365d'
                            }}>
                                ✓ {cert}
                            </span>
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
