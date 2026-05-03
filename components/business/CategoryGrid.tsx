import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCategoriesForFrontend } from '@/app/actions/categoryFrontend';
import { urlFor } from '@/sanity/lib/image';
import styles from './CategoryGrid.module.css';

export default async function CategoryGrid() {
    const result = await getCategoriesForFrontend();
    const categories = result.success ? (result.data || []) : [];

    if (categories.length === 0) {
        return (
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>全谱系产品分类</h2>
                        <p className={styles.subtitle}>提供从单兵急救到后送护理的全系产品，满足全场景战术医疗需求</p>
                    </div>
                    <p style={{ textAlign: 'center', padding: '40px 0', color: '#666' }}>
                        暂无分类数据，请在后台添加分类。
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>全谱系产品分类</h2>
                    <p className={styles.subtitle}>提供从单兵急救到后送护理的全系产品，满足全场景战术医疗需求</p>
                </div>

                <div className={styles.grid}>
                    {categories.map((cat) => {
                        const imageUrl = cat.image
                            ? urlFor(cat.image).width(600).height(400).url()
                            : `https://placehold.co/600x400/eef2f6/1b365d?text=${encodeURIComponent(cat.title.substring(0, 4))}`;

                        return (
                            <Link
                                href={`/products/category/${cat.slug || encodeURIComponent(cat.title)}`}
                                key={cat._id}
                                className={styles.card}
                            >
                                <div className={styles.cardImage} style={{
                                    backgroundImage: `url("${imageUrl}")`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <div className={styles.cardContent}>
                                    <h3 className={styles.cardTitle}>{cat.title}</h3>
                                    {cat.description && (
                                        <p className={styles.cardDesc}>{cat.description}</p>
                                    )}
                                    <span className={styles.cardLink}>
                                        浏览产品 <ArrowRight size={16} />
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
