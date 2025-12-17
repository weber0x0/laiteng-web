'use client';

import { useState } from 'react';
import styles from './ProductDetail.module.css';

interface Spec {
    label: string;
    value: string;
}

interface ProductTabsProps {
    description: string;
    specifications?: Spec[] | null;
    downloads?: any; // Placeholder for now
}

export default function ProductTabs({ description, specifications }: ProductTabsProps) {
    const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'downloads'>('desc');

    return (
        <div className={styles.tabsContainer}>
            <div className={styles.tabList}>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'desc' ? styles.tabBtnActive : ''}`}
                    onClick={() => setActiveTab('desc')}
                >
                    Description
                </button>
                {specifications && specifications.length > 0 && (
                    <button
                        className={`${styles.tabBtn} ${activeTab === 'specs' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveTab('specs')}
                    >
                        Specifications
                    </button>
                )}
                {/* Future: Downloads Tab */}
            </div>

            <div className={styles.tabContent}>
                {activeTab === 'desc' && (
                    <div dangerouslySetInnerHTML={{ __html: description }} />
                )}

                {activeTab === 'specs' && specifications && (
                    <div className={styles.tableContainer}>
                        <table className={styles.specTable}>
                            <tbody>
                                {specifications.map((spec, idx) => (
                                    <tr key={idx}>
                                        <th>{spec.label}</th>
                                        <td>{spec.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
