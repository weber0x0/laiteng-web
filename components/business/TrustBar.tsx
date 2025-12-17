import { ShieldCheck, FileCheck, Globe2, Award, Scale } from 'lucide-react';
import styles from './TrustBar.module.css';

const trustSignals = [
    { 
        icon: Globe2, 
        label: 'NATO / NSN', 
        sub: 'Listed Supplier',
        color: '#004990' 
    },
    { 
        icon: FileCheck, 
        label: 'GSA Contract', 
        sub: 'Holder',
        color: '#1a365d' 
    },
    { 
        icon: Scale, 
        label: 'FDA', 
        sub: 'Registered',
        color: '#0ea5e9' 
    },
    { 
        icon: ShieldCheck, 
        label: 'CE Marked', 
        sub: 'Certified',
        color: '#059669' 
    },
    { 
        icon: Award, 
        label: 'ISO 13485', 
        sub: 'Quality System',
        color: '#eab308' // Gold-ish
    }
];

export default function TrustBar() {
    return (
        <section className={styles.bar}>
            <div className={styles.container}>
                {trustSignals.map((item, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.iconWrapper} style={{ color: item.color, background: `${item.color}15` }}>
                            <item.icon size={24} strokeWidth={1.5} />
                        </div>
                        <div className={styles.content}>
                            <div className={styles.label}>{item.label}</div>
                            <div className={styles.sub}>{item.sub}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
