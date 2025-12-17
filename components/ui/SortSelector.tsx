'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from './SortSelector.module.css';

interface SortSelectorProps {
    currentSort: string;
}

export default function SortSelector({ currentSort }: SortSelectorProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSortChange = (newSort: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (newSort !== 'newest') {
            params.set('sort', newSort);
        } else {
            params.delete('sort');
        }

        // Remove page when changing sort
        params.delete('page');

        router.push(`/products${params.toString() ? '?' + params.toString() : ''}`);
    };

    return (
        <div className={styles.sortControl}>
            <label htmlFor="sort" className={styles.sortLabel}>Sort by:</label>
            <select
                id="sort"
                className={styles.sortSelect}
                value={currentSort}
                onChange={(e) => handleSortChange(e.target.value)}
            >
                <option value="newest">Newest First</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
            </select>
        </div>
    );
}
