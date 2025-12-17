'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import styles from './Pagination.module.css';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    baseUrl: string;
    searchParams?: Record<string, string>;
}

export default function Pagination({
    currentPage,
    totalPages,
    baseUrl,
    searchParams = {}
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const buildUrl = (page: number) => {
        const params = new URLSearchParams(searchParams);
        if (page > 1) {
            params.set('page', page.toString());
        } else {
            params.delete('page');
        }
        const queryString = params.toString();
        return queryString ? `${baseUrl}?${queryString}` : baseUrl;
    };

    // Calculate visible page numbers
    const getVisiblePages = () => {
        const pages: (number | 'ellipsis')[] = [];
        const showPages = 5; // Max pages to show

        if (totalPages <= showPages + 2) {
            // Show all pages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (currentPage > 3) {
                pages.push('ellipsis');
            }

            // Pages around current
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push('ellipsis');
            }

            // Always show last page
            pages.push(totalPages);
        }

        return pages;
    };

    const visiblePages = getVisiblePages();

    return (
        <nav className={styles.container} aria-label="Pagination">
            <div className={styles.info}>
                第 {currentPage} 页，共 {totalPages} 页
            </div>

            <div className={styles.buttons}>
                {/* First Page */}
                {currentPage > 2 && (
                    <Link
                        href={buildUrl(1)}
                        className={styles.navButton}
                        aria-label="First page"
                    >
                        <ChevronsLeft size={18} />
                    </Link>
                )}

                {/* Previous Page */}
                {currentPage > 1 ? (
                    <Link
                        href={buildUrl(currentPage - 1)}
                        className={styles.navButton}
                        aria-label="Previous page"
                    >
                        <ChevronLeft size={18} />
                    </Link>
                ) : (
                    <span className={`${styles.navButton} ${styles.disabled}`}>
                        <ChevronLeft size={18} />
                    </span>
                )}

                {/* Page Numbers */}
                <div className={styles.pages}>
                    {visiblePages.map((page, index) =>
                        page === 'ellipsis' ? (
                            <span key={`ellipsis-${index}`} className={styles.ellipsis}>
                                ...
                            </span>
                        ) : (
                            <Link
                                key={page}
                                href={buildUrl(page)}
                                className={`${styles.pageButton} ${currentPage === page ? styles.active : ''}`}
                                aria-current={currentPage === page ? 'page' : undefined}
                            >
                                {page}
                            </Link>
                        )
                    )}
                </div>

                {/* Next Page */}
                {currentPage < totalPages ? (
                    <Link
                        href={buildUrl(currentPage + 1)}
                        className={styles.navButton}
                        aria-label="Next page"
                    >
                        <ChevronRight size={18} />
                    </Link>
                ) : (
                    <span className={`${styles.navButton} ${styles.disabled}`}>
                        <ChevronRight size={18} />
                    </span>
                )}

                {/* Last Page */}
                {currentPage < totalPages - 1 && (
                    <Link
                        href={buildUrl(totalPages)}
                        className={styles.navButton}
                        aria-label="Last page"
                    >
                        <ChevronsRight size={18} />
                    </Link>
                )}
            </div>
        </nav>
    );
}
