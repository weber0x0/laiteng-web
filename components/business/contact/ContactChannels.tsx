import { Mail, Shield, Briefcase, HeadphonesIcon } from 'lucide-react';
import styles from '@/app/(website)/contact/page.module.css';

const channels = [
    {
        id: 'sales',
        icon: Briefcase,
        title: 'Global Sales',
        email: 'sales@laiteng.com',
        desc: 'Distributor & Wholesaler Inquiries'
    },
    {
        id: 'gov',
        icon: Shield,
        title: 'Gov / Military',
        email: 'gov@laiteng.com',
        desc: 'Tenders & Defense Contracts'
    },
    {
        id: 'oem',
        icon: Briefcase,
        title: 'OEM Services',
        email: 'oem@laiteng.com',
        desc: 'Custom Manufacturing'
    },
    {
        id: 'support',
        icon: HeadphonesIcon,
        title: 'Support',
        email: 'support@laiteng.com',
        desc: 'Product Training & After-sales'
    }
];

export default function ContactChannels() {
    return (
        <div className={styles.cardsGrid}>
            {channels.map((channel) => (
                <a href={`mailto:${channel.email}`} key={channel.id} className={styles.card}>
                    <div className={styles.cardIconBox}>
                        <channel.icon size={24} />
                    </div>
                    <div className={styles.cardTitle}>{channel.title}</div>
                    <div className={styles.cardDesc}>{channel.desc}</div>
                    <div className={styles.cardAction}>Email Team →</div>
                </a>
            ))}
        </div>
    );
}
