import styles from './loading.module.css';

export default function ProductsLoading() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonText} />
            </div>

            <div className={styles.grid}>
                {[...Array(6)].map((_, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.skeletonImage} />
                        <div className={styles.skeletonCardTitle} />
                        <div className={styles.skeletonCardText} />
                        <div className={styles.skeletonButton} />
                    </div>
                ))}
            </div>
        </div>
    );
}
