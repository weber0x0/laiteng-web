'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import styles from './Header.module.css';

interface NavbarProps {
    categories?: Array<{ title: string; slug: string }>;
}

export default function Navbar({ categories = [] }: NavbarProps) {
    const pathname = usePathname();

    const isActive = (path: string) => {
        return pathname === path || pathname.startsWith(`${path}/`);
    };

    return (
        <nav className={styles.navLinks}>
            {/* Products Dropdown */}
            <div className={styles.navItem}>
                <Link href="/products" className={`${styles.navLink} ${isActive('/products') ? styles.navLinkActive : ''}`}>
                    Products <ChevronDown size={14} className={styles.chevron} />
                </Link>
                <div className={styles.dropdown}>
                    <Link href="/products" className={styles.dropdownItem}>All Products</Link>
                    {categories.length > 0 ? (
                        categories.map((cat) => (
                            <Link key={cat.slug} href={`/products?category=${cat.slug}`} className={styles.dropdownItem}>
                                {cat.title}
                            </Link>
                        ))
                    ) : (
                        // Fallback in case of fetch fail
                        <>
                            <Link href="/products?category=airway-management" className={styles.dropdownItem}>Airway Management</Link>
                            <Link href="/products?category=hemorrhage-control" className={styles.dropdownItem}>Hemorrhage Control</Link>
                            <Link href="/products?category=kits-sets" className={styles.dropdownItem}>Kits & Sets</Link>
                        </>
                    )}
                </div>
            </div>

            {/* Solutions Dropdown */}
            <div className={styles.navItem}>
                <span className={`${styles.navLink} ${isActive('/solutions') || isActive('/clinical-data') || isActive('/oem') ? styles.navLinkActive : ''}`}>
                    Solutions <ChevronDown size={14} className={styles.chevron} />
                </span>
                <div className={`${styles.dropdown} ${styles.megaDropdown}`}>
                    <div className={styles.dropdownSection}>
                        <div className={styles.dropdownHeader}>By Industry</div>
                        <Link href="/solutions/military" className={styles.dropdownItem}>
                            <span>🛡️</span> Military Defense
                        </Link>
                        <Link href="/solutions/ems" className={styles.dropdownItem}>
                            <span>🚑</span> EMS & First Responders
                        </Link>
                        <Link href="/solutions/hospital" className={styles.dropdownItem}>
                            <span>🏥</span> Hospital & Surgery
                        </Link>
                    </div>
                    <div className={styles.dropdownDivider}></div>
                    <div className={styles.dropdownSection}>
                        <div className={styles.dropdownHeader}>Services</div>
                        <Link href="/clinical-data" className={styles.dropdownItem}>
                            <span>📊</span> Clinical Data
                        </Link>
                        <Link href="/oem" className={styles.dropdownItem}>
                            <span>🏭</span> OEM Manufacturing
                        </Link>
                        <Link href="/resources" className={styles.dropdownItem}>
                            <span>🎓</span> Training & Resources
                        </Link>
                    </div>
                </div>
            </div>

            <Link href="/about" className={`${styles.navLink} ${isActive('/about') ? styles.navLinkActive : ''}`}>
                About
            </Link>

            <Link href="/blog" className={`${styles.navLink} ${isActive('/blog') ? styles.navLinkActive : ''}`}>
                Blog
            </Link>

            <Link href="/contact" className={`${styles.navLink} ${isActive('/contact') ? styles.navLinkActive : ''}`}>
                Contact
            </Link>
        </nav>
    );
}
