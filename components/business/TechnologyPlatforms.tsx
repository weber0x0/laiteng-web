import styles from './TechnologyPlatforms.module.css';
import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TechnologyPlatforms() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.headerTitle}>Technology Platforms</h2>
                    <p className={styles.headerDesc}>
                        Proprietary biomaterials tailored for specific operational needs.
                    </p>
                </div>

                <div className={styles.grid}>
                    {/* Gen 1 */}
                    <div className={styles.card}>
                        <span className={styles.badge}>Gen 1</span>
                        <h3 className={styles.title}>Kaolin Series</h3>
                        <p className={styles.desc}>Inorganic mineral agent tailored for cost-effective mass casualty response.</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> Factor XII Activation
                            </li>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> 5-Year Shelf Life
                            </li>
                        </ul>
                        <Link href="/products?category=kaolin" className={styles.cardLink}>
                            View Products <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Gen 2 */}
                    <div className={`${styles.card} ${styles.cardHighlighted}`}>
                        <span className={`${styles.badge} ${styles.badgeHighlighted}`}>Gen 2</span>
                        <h3 className={styles.title}>Zeolite Series</h3>
                        <p className={styles.desc}>Advanced dehydration technology for stopping arterial bleeding in seconds.</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> 15-30s Reaction Time
                            </li>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> No Heat Generation
                            </li>
                        </ul>
                        <Link href="/products?category=zeolite" className={styles.cardLink}>
                            View Products <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Gen 3 */}
                    <div className={styles.card}>
                        <span className={styles.badge}>Gen 3</span>
                        <h3 className={styles.title}>Chitosan Series</h3>
                        <p className={styles.desc}>Biocompatible marine polymer for internal surgery and complex wounds.</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> Biodegradable
                            </li>
                            <li className={styles.listItem}>
                                <Check size={14} className={styles.icon} /> Antimicrobial
                            </li>
                        </ul>
                        <Link href="/products?category=chitosan" className={styles.cardLink}>
                            View Products <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}


