import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getBlogPostBySlug } from '@/app/actions/blog';
import { urlFor } from '@/sanity/lib/image';
import styles from './page.module.css';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { generateArticleSchema } from '@/lib/seo/schema';

interface PageProps {
    params: Promise<{ slug: string }>;
}

const categoryLabels: Record<string, string> = {
    news: 'Company News',
    industry: 'Industry Insights',
    technical: 'Technical Articles',
    product: 'Product Updates',
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const result = await getBlogPostBySlug(slug);

    if (!result.success || !result.data) {
        return {
            title: 'Article Not Found | Laiteng Medical',
        };
    }

    const post = result.data;
    const seo = post.seo || {};

    return {
        title: seo.metaTitle || `${post.title} | Laiteng Medical Blog`,
        description: seo.metaDescription || post.excerpt,
        keywords: seo.keywords?.join(', '),
        robots: seo.noIndex ? 'noindex, nofollow' : 'index, follow',
        openGraph: {
            title: seo.metaTitle || post.title,
            description: seo.metaDescription || post.excerpt,
            images: seo.ogImage?.asset
                ? [urlFor(seo.ogImage).url()]
                : post.featuredImage?.asset
                    ? [urlFor(post.featuredImage).url()]
                    : undefined,
            type: 'article',
            publishedTime: post.publishedAt,
        },
        ...(seo.canonicalUrl && { alternates: { canonical: seo.canonicalUrl } }),
    };
}

// Custom components for PortableText


export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const result = await getBlogPostBySlug(slug);

    if (!result.success || !result.data) {
        notFound();
    }

    const post = result.data;

    // Generate Schema
    const jsonLd = generateArticleSchema({
        title: post.title,
        description: post.seo?.metaDescription,
        excerpt: post.excerpt,
        publishedAt: post.publishedAt,
        author: post.author,
        image: post.featuredImage || post.seo?.ogImage,
        slug: post.slug.current || slug
    });

    return (
        <main className={styles.main}>
            <JsonLd data={jsonLd} />
            {/* Hero Section */}
            <section className={styles.hero}>
                {post.featuredImage?.asset && (
                    <Image
                        src={urlFor(post.featuredImage).width(1920).height(600).url()}
                        alt={post.featuredImage.alt || post.title}
                        fill
                        className={styles.heroImage}
                        priority
                    />
                )}
                <div className={styles.heroOverlay} />
                <div className={styles.heroContent}>
                    <div className={styles.container}>
                        <Link href="/blog" className={styles.backLink}>
                            <ArrowLeft size={20} />
                            Back to Blog
                        </Link>
                        {post.category && (
                            <span className={styles.category}>
                                {categoryLabels[post.category] || post.category}
                            </span>
                        )}
                        <h1 className={styles.heroTitle}>{post.title}</h1>
                        <div className={styles.meta}>
                            {post.publishedAt && (
                                <span className={styles.metaItem}>
                                    <Calendar size={16} />
                                    {new Date(post.publishedAt).toLocaleDateString('zh-CN', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                </span>
                            )}
                            {post.author && (
                                <span className={styles.metaItem}>
                                    <User size={16} />
                                    {post.author}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className={styles.content}>
                <div className={styles.container}>
                    <article className={styles.article}>
                        {post.content && (
                            <div
                                className={styles.prose}
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        )}

                        {post.tags && post.tags.length > 0 && (
                            <div className={styles.tags}>
                                <Tag size={16} />
                                {post.tags.map((tag: string) => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        )}
                    </article>
                </div>
            </section>
        </main>
    );
}
