'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, Loader2 } from 'lucide-react';
import styles from './SearchBar.module.css';

interface SearchResult {
    id: string;
    title: string;
    slug: string;
    sku?: string;
    category: string;
    image?: string;
    description?: string;
}

export default function SearchBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);

    // Debounced search
    const performSearch = useCallback(async (searchQuery: string) => {
        if (searchQuery.length < 2) {
            setResults([]);
            return;
        }

        setIsLoading(true);
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000); // 5s timeout

        try {
            const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`, {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error('Search failed');
            }

            const data = await response.json();
            setResults(data.results || []);
        } catch (error: any) {
            if (error.name === 'AbortError') {
                console.warn('Search request timed out');
            } else {
                console.error('Search failed:', error);
            }
            setResults([]);
        } finally {
            clearTimeout(timeout);
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            performSearch(query);
        }, 300);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query, performSearch]);

    // Focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => Math.max(prev - 1, -1));
        } else if (e.key === 'Enter' && selectedIndex >= 0 && results[selectedIndex]) {
            window.location.href = `/products/${results[selectedIndex].slug}`;
        } else if (e.key === 'Escape') {
            setIsOpen(false);
        }
    };

    const handleClose = () => {
        setIsOpen(false);
        setQuery('');
        setResults([]);
        setSelectedIndex(-1);
    };

    return (
        <div className={styles.container} ref={containerRef}>
            {!isOpen ? (
                <button
                    className={styles.searchButton}
                    onClick={() => setIsOpen(true)}
                    aria-label="Open search"
                >
                    <Search size={20} />
                </button>
            ) : (
                <div className={styles.searchWrapper}>
                    <div className={styles.inputWrapper}>
                        <Search size={18} className={styles.searchIcon} />
                        <input
                            ref={inputRef}
                            type="text"
                            className={styles.input}
                            placeholder="Search products..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        {isLoading ? (
                            <Loader2 size={18} className={styles.loadingIcon} />
                        ) : (
                            <button className={styles.closeButton} onClick={handleClose}>
                                <X size={18} />
                            </button>
                        )}
                    </div>

                    {/* Results Dropdown */}
                    {(results.length > 0 || (query.length >= 2 && !isLoading)) && (
                        <div className={styles.dropdown}>
                            {results.length > 0 ? (
                                <>
                                    <div className={styles.resultsHeader}>
                                        {results.length} results found
                                    </div>
                                    {results.map((result, index) => (
                                        <Link
                                            key={result.id}
                                            href={`/products/${result.slug}`}
                                            className={`${styles.resultItem} ${index === selectedIndex ? styles.selected : ''}`}
                                            onClick={handleClose}
                                        >
                                            <div className={styles.resultImage}>
                                                {result.image ? (
                                                    <Image
                                                        src={result.image}
                                                        alt={result.title}
                                                        width={48}
                                                        height={48}
                                                        style={{ objectFit: 'cover' }}
                                                    />
                                                ) : (
                                                    <div className={styles.imagePlaceholder}>
                                                        <Search size={16} />
                                                    </div>
                                                )}
                                            </div>
                                            <div className={styles.resultContent}>
                                                <div className={styles.resultTitle}>{result.title}</div>
                                                <div className={styles.resultMeta}>
                                                    <span className={styles.resultCategory}>{result.category}</span>
                                                    {result.sku && <span className={styles.resultSku}>SKU: {result.sku}</span>}
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                    <Link href={`/products?q=${encodeURIComponent(query)}`} className={styles.viewAll} onClick={handleClose}>
                                        View all results →
                                    </Link>
                                </>
                            ) : (
                                <div className={styles.noResults}>
                                    No products found for &quot;{query}&quot;
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
