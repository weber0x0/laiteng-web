import Link from 'next/link';
import { AlertTriangle, Home, PackageSearch } from 'lucide-react';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <span className={styles.errorCode}>404</span>

            <div className={styles.content}>
                <AlertTriangle className={styles.icon} />
                <h1 className={styles.title}>Page Not Found</h1>
                <p className={styles.description}>
                    We couldn't find the page you were looking for. It might have been moved, deleted, or you may have typed the URL incorrectly.
                </p>

                <div className={styles.actions}>
                    <Link href="/" className={styles.buttonPrimary}>
                        <Home className="w-5 h-5 mr-2" />
                        Back to Home
                    </Link>
                    <Link href="/products" className={styles.buttonSecondary}>
                        <PackageSearch className="w-5 h-5 mr-2" />
                        Browse Products
                    </Link>
                </div>
            </div>
        </div>
    );
}
