import styles from './ClinicalEvidence.module.css';
import Button from '@/components/ui/Button';
import { Download } from 'lucide-react';

interface StatItem {
    value: string;
    label: string;
    description?: string;
}

export interface ClinicalEvidenceProps {
    title?: string;
    stats?: StatItem[];
}

export default function ClinicalEvidence({ title, stats }: ClinicalEvidenceProps) {
    const defaultStats: StatItem[] = [
        { value: '60s', label: 'Average Time to Hemostasis', description: 'Achieved in 100% of test subjects with Gen 2 formula.' },
        { value: '0°C', label: 'No Exothermic Reaction', description: 'Peak temperature change < 1°C. No tissue burns.' }
    ];

    const displayStats = (stats && stats.length > 0) ? stats : defaultStats;

    return (
        <section id="clinical" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.headerTitle}>{title || "Proven Efficacy"}</h2>
                    <p className={styles.headerDesc}>
                        Data derived from independent comparative studies against industry standard gauze.
                    </p>
                </div>

                <div className={styles.grid}>
                    {/* Text Side */}
                    <div className={styles.textSide}>
                        <h3 className={styles.subTitle}>
                            Superior Hemostasis in <br />
                            High-Pressure Models
                        </h3>
                        <p className={styles.description}>
                            In swine femoral artery transection models, Laiteng Generation 2 (Zeolite)
                            demonstrated significantly faster time to hemostasis compared to traditional kaolin gauze.
                        </p>

                        {displayStats.map((stat, idx) => (
                            <div key={idx} className={styles.dataPoint}>
                                <div className={styles.dpNum}>{stat.value}</div>
                                <div className={styles.dpDesc}>
                                    <h4>{stat.label}</h4>
                                    <p>{stat.description}</p>
                                </div>
                            </div>
                        ))}

                        <div style={{ marginTop: '20px' }}>
                            <Button variant="outline" size="md">
                                Download Full Report <Download size={16} style={{ marginLeft: 8 }} />
                            </Button>
                        </div>
                    </div>

                    {/* Chart Side - Keeping static for now as per plan, can be made dynamic later */}
                    <div className={styles.chartCard}>
                        <h4 className={styles.chartTitle}>Time to Hemostasis (Seconds) - Lower is Better</h4>
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.barCol}>
                                <div className={`${styles.bar} ${styles.barStandard}`}></div>
                                <div className={styles.barLabel}>Standard<br />Gauze</div>
                                <div className={styles.barValue}>300s</div>
                            </div>
                            <div className={styles.barCol}>
                                <div className={`${styles.bar} ${styles.barCompetitor}`}></div>
                                <div className={styles.barLabel}>Competitor<br />Brand X</div>
                                <div className={styles.barValue}>180s</div>
                            </div>
                            <div className={styles.barCol}>
                                <div className={`${styles.bar} ${styles.barLaiteng}`}></div>
                                <div className={`${styles.barLabel} ${styles.highlight}`}>Laiteng<br />Gen 2</div>
                                <div className={`${styles.barValue} ${styles.highlight}`}>45s</div>
                            </div>
                        </div>
                        <p className={styles.source}>* Independent Lab Study 2024, Ref: LT-LAB-092</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
