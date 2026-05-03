import styles from './loading.module.css';

export default function BlogLoading() {
    return (
        <div className={styles.container}>
            {/* Header Skeleton */}
            <div className={styles.header}>
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonSubtitle} />
            </div>

            {/* Blog Grid Skeleton */}
            <div className={styles.grid}>
                {/* Generate 6 skeleton cards */}
                {[...Array(6)].map((_, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.skeletonImage} />
                        <div className={styles.cardContent}>
                            <div className={styles.skeletonMeta}>
                                <div className={styles.skeletonTag} />
                                <div className={styles.skeletonDate} />
                            </div>
                            <div className={styles.skeletonCardTitle} />
                            <div className={styles.skeletonExcerpt} />
                            <div className={styles.skeletonExcerptShort} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
