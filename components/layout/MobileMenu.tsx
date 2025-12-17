'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import styles from './Header.module.css';
import Button from '@/components/ui/Button';

const navLinks = [
    { href: '/products', label: 'Products' },
    // Solutions - Industry
    { href: '/solutions/military', label: 'Military Defense' },
    { href: '/solutions/ems', label: 'EMS & Police' },
    { href: '/solutions/hospital', label: 'Hospital Care' },
    // Solutions - Services
    { href: '/clinical-data', label: 'Clinical Data' },
    { href: '/oem', label: 'OEM Services' },
    { href: '/resources', label: 'Resources' },

    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
];

interface MobileMenuProps {
    categories?: Array<{ title: string; slug: string }>;
}

export default function MobileMenu({ categories = [] }: MobileMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(true); // Default open for better visibility

    // Close menu on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            {/* Toggle Button */}
            <button
                className={styles.mobileMenuBtn}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className={styles.mobileMenuOverlay} onClick={() => setIsOpen(false)}>
                    <nav
                        className={styles.mobileNav}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Products Section with Toggle */}
                        <div className={styles.mobileNavItem}>
                            <button
                                className={styles.mobileNavLink}
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', width: '100%', border: 'none', background: 'none', padding: '16px 0', textAlign: 'left' }}
                                aria-expanded={isProductsOpen}
                                aria-controls="mobile-products-submenu"
                            >
                                <span style={{ fontWeight: 700 }}>Products</span>
                                <ChevronDown size={16} style={{ transform: isProductsOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                            </button>

                            {/* Dynamic Categories Submenu */}
                            {isProductsOpen && (
                                <div style={{ paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 8 }}>
                                    <Link href="/products" className={styles.subLink} onClick={() => setIsOpen(false)}>
                                        All Products
                                    </Link>
                                    {categories.map((cat) => (
                                        <Link
                                            key={cat.slug}
                                            href={`/products?category=${cat.slug}`}
                                            className={styles.subLink}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {cat.title}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Static Links */}
                        {navLinks.filter(l => l.label !== 'Products').map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={styles.mobileNavLink}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Quote Button */}
                        <div style={{ marginTop: 24 }}>
                            <Button href="/contact" variant="primary" size="md" onClick={() => setIsOpen(false)}>
                                Request Quote
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </>
    );
}
