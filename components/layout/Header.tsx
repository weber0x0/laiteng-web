import Link from 'next/link';
import Navbar from './Navbar';
import { Mail, FileText } from 'lucide-react';
import styles from './Header.module.css';
import Button from '@/components/ui/Button';
import SearchBar from '@/components/ui/SearchBar';
import MobileMenu from './MobileMenu';
import { getSiteSettings } from '@/app/actions/siteSettings';
import { client } from '@/sanity/lib/client';

export default async function Header() {
    const { data: settings } = await getSiteSettings();
    const contactEmail = settings?.contactEmail || 'sales@laiteng.com';

    // Fetch categories for navigation using the same query as ProductsPage
    let categories: Array<{ title: string; slug: string }> = [];
    try {
        categories = await client.fetch(
            `*[_type == "category"] | order(title asc) {title, "slug": slug.current}`,
            {},
            { next: { revalidate: 3600 } } // Cache for 1 hour
        );
    } catch (error) {
        console.error("Error fetching categories for header:", error);
    }

    return (
        <>
            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className={styles.topBarContainer}>
                    <span className={styles.topBarItem}>
                        <FileText size={14} /> GSA Contract Holder
                    </span>
                    <span className={styles.topBarItem}>
                        <Mail size={14} /> {contactEmail}
                    </span>
                </div>
            </div>

            {/* Main Navigation */}
            <header className={styles.headerSticky}>
                <div className={styles.navInner}>
                    {/* Logo */}
                    <Link href="/" className={styles.logo}>
                        Laiteng
                    </Link>

                    {/* Desktop Navigation */}
                    <Navbar categories={categories} />

                    {/* Search Bar */}
                    <SearchBar />

                    <div className={styles.navLinks}>
                        <Button href="/contact" variant="primary" size="sm">
                            Request Quote
                        </Button>
                    </div>

                    {/* Mobile Menu (Client Component) */}
                    <MobileMenu categories={categories} />
                </div>
            </header>
        </>
    );
}
