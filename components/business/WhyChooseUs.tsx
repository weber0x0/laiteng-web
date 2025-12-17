import ScrollReveal from '../ui/ScrollReveal';
import { Zap, Thermometer, FileCheck, Factory, ArrowRight } from 'lucide-react';
import styles from './WhyChooseUs.module.css';
import Button from '@/components/ui/Button';

const items = [
    {
        icon: Zap,
        title: 'Fastest Hemostasis',
        desc: '15-60 second clotting, validated in arterial models.'
    },
    {
        icon: Thermometer,
        title: 'Zero Burn Risk',
        desc: 'Pre-hydrated zeolite eliminates exothermic reactions.'
    },
    {
        icon: FileCheck,
        title: 'Regulatory Ready',
        desc: 'ISO 13485, CE, FDA. Full dossiers for local registration.'
    },
    {
        icon: Factory,
        title: 'Flexible OEM/ODM',
        desc: 'Custom formulations, packaging, branding. MOQ from 1,000 units.'
    }
];

export default function WhyChooseUs() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <ScrollReveal>
                    <div className={styles.header}>
                        <h2 className={styles.title}>Why Choose Laiteng</h2>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {items.map((item, i) => {
                        const delay = (Math.min((i + 1) * 100, 500)) as 100 | 200 | 300 | 400 | 500;
                        return (
                            <ScrollReveal key={i} delay={delay} width="auto" className="flex-1">
                                <div className={styles.card}>
                                    <div className={styles.iconWrapper}>
                                        <item.icon size={28} />
                                    </div>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                    <p className={styles.cardDesc}>{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>

                {/* Section CTA */}
                <ScrollReveal delay={500}>
                    <div style={{ textAlign: 'center', marginTop: 40 }}>
                        <Button href="/about" variant="outline" size="md">
                            Learn More <ArrowRight size={16} style={{ marginLeft: 8 }} />
                        </Button>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}


