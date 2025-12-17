import { ShieldCheck, Award, FileCheck, FlaskConical, Lightbulb } from 'lucide-react';
import styles from './QualityAssurance.module.css';

const certifications = [
    { icon: ShieldCheck, name: 'ISO 13485', label: 'ISO 13485:2016' },
    { icon: Award, name: 'CE', label: 'CE Mark (EU)' },
    { icon: FileCheck, name: 'FDA', label: 'FDA Registered' },
    { icon: FlaskConical, name: 'ISO 10993', label: 'Biocompatibility' },
    { icon: Lightbulb, name: 'Patent', label: 'Invention Patents' },
];

export default function QualityAssurance() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.headerTitle}>Quality Assurance</h2>
                    <p className={styles.headerDesc}>
                        Manufacturing excellence certified by global regulatory bodies.
                    </p>
                </div>

                <div className={styles.grid}>
                    {certifications.map((cert, i) => (
                        <div key={i} className={styles.item}>
                            <div className={styles.imgWrapper}>
                                <cert.icon size={48} strokeWidth={1.5} />
                            </div>
                            <div className={styles.label}>{cert.name}</div>
                            <div className={styles.title}>{cert.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
