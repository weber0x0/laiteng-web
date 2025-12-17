import { Zap, Shield, Award } from 'lucide-react';
import styles from '@/components/business/Hero.module.css';

export default function HeroStats() {
    return (
        <div className={`${styles.visualArea} animate-fade-up delay-400`}>
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <Zap size={32} />
                    <div className={styles.statValue}>60s</div>
                    <div className={styles.statLabel}>Hemostasis</div>
                </div>
                <div className={styles.statCard}>
                    <Shield size={32} />
                    <div className={styles.statValue}>500+</div>
                    <div className={styles.statLabel}>Clients Served</div>
                </div>
                <div className={styles.statCard}>
                    <Award size={32} />
                    <div className={styles.statValue}>50+</div>
                    <div className={styles.statLabel}>Countries</div>
                </div>
            </div>
        </div>
    );
}
