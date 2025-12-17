import Link from 'next/link';
import { Shield, Ambulance, Stethoscope, ArrowRight, LucideIcon } from 'lucide-react';
import styles from './MissionSelector.module.css';
import ScrollReveal from '../ui/ScrollReveal';

export interface MissionItem {
    title: string;
    description: string;
    link: string;
    iconName?: string;
}

export interface MissionSelectorProps {
    missions?: MissionItem[];
}

const iconMap: Record<string, LucideIcon> = {
    'Shield': Shield,
    'Ambulance': Ambulance,
    'Stethoscope': Stethoscope
};

export default function MissionSelector({ missions }: MissionSelectorProps) {
    const defaultMissions: MissionItem[] = [
        { title: 'Military Defense', description: 'TCCC compliant gear for combat zones.', link: '/solutions/military', iconName: 'Shield' },
        { title: 'EMS & Police', description: 'First responder rapid application tools.', link: '/solutions/ems', iconName: 'Ambulance' },
        { title: 'Hospital Care', description: 'Surgical grade biodegradable hemostats.', link: '/solutions/hospital', iconName: 'Stethoscope' }
    ];

    const displayMissions = (missions && missions.length > 0) ? missions : defaultMissions;

    return (
        <section className={styles.missionSelector}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {displayMissions.map((item, index) => {
                        const Icon = (item.iconName && iconMap[item.iconName]) ? iconMap[item.iconName] : Shield;
                        // Determine delay: 0 for first, 100 for second, 200 for third
                        // ScrollReveal accepts 100...500
                        const delayValue = (index * 100) === 0 ? undefined : (index * 100) as 100 | 200;

                        return (
                            <ScrollReveal key={index} delay={delayValue} width="auto" className="flex-1">
                                <Link href={item.link || '#'} className={styles.card}>
                                    <div>
                                        <Icon size={32} className={styles.icon} />
                                        <h3 className={styles.title}>{item.title}</h3>
                                        <p className={styles.desc}>{item.description}</p>
                                    </div>
                                    <div className={styles.link}>
                                        Explore Kits <ArrowRight size={14} />
                                    </div>
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
