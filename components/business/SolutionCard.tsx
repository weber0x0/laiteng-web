import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './SolutionCard.module.css';

interface SolutionCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
}

export default function SolutionCard({ id, title, description, image }: SolutionCardProps) {
    return (
        <Link href={`/solutions/${id}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <div
                    className={styles.image}
                    style={{
                        backgroundImage: `url("${image}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <span className={styles.link}>
                    了解更多 <ArrowRight size={20} />
                </span>
            </div>
        </Link>
    );
}
