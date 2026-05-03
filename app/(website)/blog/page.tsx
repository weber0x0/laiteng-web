import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getPublishedBlogPosts } from '@/app/actions/blog';
import { urlFor } from '@/sanity/lib/image';
import { getShimmerDataUrl } from '@/lib/imageUtils';
import styles from './page.module.css';
import { Calendar, User, ArrowRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
    title: 'Blog & News | Laiteng Medical',
    description: 'Latest updates, industry insights, technical articles and product announcements from Laiteng Medical',
    openGraph: {
        title: 'Blog & News | Laiteng Medical',
        description: 'Latest updates, industry insights, technical articles and product announcements',
        type: 'website',
    },
};

const categoryLabels: Record<string, string> = {
    news: 'Company News',
    industry: 'Industry Insights',
    technical: 'Technical Articles',
    product: 'Product Updates',
};

interface BlogPost {
    _id: string;
    title: string;
    slug: { current: string };
    excerpt?: string;
    category?: string;
    author?: string;
    publishedAt?: string;
    featuredImage?: {
        asset?: { _ref: string };
        alt?: string;
    };
}

export default async function BlogListPage() {
    const result = await getPublishedBlogPosts();
    const posts: BlogPost[] = result.success && result.data ? result.data : [];

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteUrl },
        { name: 'Blog', url: `${siteUrl}/blog` }
    ]);
    const webPageSchema = generateWebPageSchema({
        title: 'Blog & News | Laiteng Medical',
        description: 'Latest updates, industry insights, technical articles and product announcements.',
        url: `${siteUrl}/blog`
    });

    return (
        <main className={styles.main}>
            <JsonLd data={[breadcrumbSchema, webPageSchema]} />
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>Blog & News</h1>
                    <p className={styles.heroSubtitle}>
                        Latest updates, industry insights, technical articles and product announcements
                    </p>
                </div>
            </section>

            {/* Posts Grid */}
            <section className={styles.content}>
                <div className={styles.container}>
                    {posts.length === 0 ? (
                        <div className={styles.empty}>
                            <p>No posts available</p>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {posts.map((post) => (
                                <article key={post._id} className={styles.card}>
                                    <Link href={`/blog/${post.slug.current}`} className={styles.cardLink}>
                                        <div className={styles.cardImage}>
                                            {post.featuredImage?.asset ? (
                                                <Image
                                                    src={urlFor(post.featuredImage).width(600).height(340).url()}
                                                    alt={post.featuredImage.alt || post.title}
                                                    fill
                                                    placeholder="blur"
                                                    blurDataURL={getShimmerDataUrl(600, 340)}
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            ) : (
                                                <div className={styles.placeholder}>
                                                    <span>📝</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className={styles.cardBody}>
                                            {post.category && (
                                                <span className={styles.category}>
                                                    {categoryLabels[post.category] || post.category}
                                                </span>
                                            )}
                                            <h2 className={styles.cardTitle}>{post.title}</h2>
                                            {post.excerpt && (
                                                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                                            )}
                                            <div className={styles.cardMeta}>
                                                {post.publishedAt && (
                                                    <span className={styles.metaItem}>
                                                        <Calendar size={14} />
                                                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric'
                                                        })}
                                                    </span>
                                                )}
                                                {post.author && (
                                                    <span className={styles.metaItem}>
                                                        <User size={14} />
                                                        {post.author}
                                                    </span>
                                                )}
                                            </div>
                                            <span className={styles.readMore}>
                                                Read More <ArrowRight size={16} />
                                            </span>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
