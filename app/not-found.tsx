import Link from 'next/link';
import { Home, ArrowRight, FileQuestion } from 'lucide-react';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.iconWrapper}>
                    <FileQuestion size={64} className={styles.icon} />
                </div>
                <h1 className={styles.title}>Page Not Found</h1>
                <p className={styles.description}>
                    We couldn't find the page you were looking for. It might have been moved, deleted, or never existed.
                </p>
                <div className={styles.actions}>
                    <Link href="/" className={styles.primaryButton}>
                        <Home size={18} />
                        Back to Home
                    </Link>
                    <Link href="/products" className={styles.secondaryButton}>
                        View Products
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
