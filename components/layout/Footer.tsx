import Link from 'next/link';
import { Linkedin, Youtube, MessageCircle, Twitter, Facebook, Instagram } from 'lucide-react';
import styles from './Footer.module.css';
import { getSiteSettings } from '@/app/actions/siteSettings';

export default async function Footer() {
    const { data: settings } = await getSiteSettings();
    const social = settings?.socialLinks || {};
    const contactEmail = settings?.contactEmail || 'sales@laiteng.com';
    const contactPhone = settings?.contactPhone;
    const address = settings?.address || 'Beijing, China';

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div>
                        <Link href="/" className={styles.logo}>LAITENG</Link>
                        <p className={styles.tagline}>Innovating for Life.<br />Engineered for Survival.</p>
                        <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
                            {social.linkedin && (
                                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="LinkedIn">
                                    <Linkedin size={20} />
                                </a>
                            )}
                            {social.youtube && (
                                <a href={social.youtube} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="YouTube">
                                    <Youtube size={20} />
                                </a>
                            )}
                            {social.twitter && (
                                <a href={social.twitter} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Twitter">
                                    <Twitter size={20} />
                                </a>
                            )}
                            {social.facebook && (
                                <a href={social.facebook} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Facebook">
                                    <Facebook size={20} />
                                </a>
                            )}
                            {social.instagram && (
                                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="Instagram">
                                    <Instagram size={20} />
                                </a>
                            )}
                            {/* Fallback Static WhatsApp if needed, or remove if strictly dynamic */}
                            {!Object.keys(social).length && (
                                <>
                                    <a href="#" className={styles.link} aria-label="LinkedIn"><Linkedin size={20} /></a>
                                    <a href="#" className={styles.link} aria-label="YouTube"><Youtube size={20} /></a>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className={styles.columnTitle}>Products</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/products?category=kaolin" className={styles.link}>Kaolin Series</Link></li>
                            <li><Link href="/products?category=zeolite" className={styles.link}>Zeolite Series</Link></li>
                            <li><Link href="/products?category=chitosan" className={styles.link}>Chitosan Series</Link></li>
                            <li><Link href="/products?category=kits" className={styles.link}>IFAK Kits</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className={styles.columnTitle}>Resources</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/clinical-data" className={styles.link}>Clinical Data</Link></li>
                            <li><Link href="/oem" className={styles.link}>OEM Services</Link></li>
                            <li><Link href="/resources" className={styles.link}>Resources</Link></li>
                            <li><Link href="/blog" className={styles.link}>Blog</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className={styles.columnTitle}>Contact</h4>
                        <ul className={styles.linkList}>
                            <li><a href={`mailto:${contactEmail}`} className={styles.link}>{contactEmail}</a></li>
                            {contactPhone && (
                                <li><a href={`tel:${contactPhone.replace(/\s+/g, '')}`} className={styles.link}>{contactPhone}</a></li>
                            )}
                            <li><span className={styles.link} style={{ opacity: 0.8, whiteSpace: 'pre-line' }}>{address}</span></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <div>&copy; {new Date().getFullYear()} {settings?.siteName || 'Laiteng Medical'}.</div>
                    <div className={styles.bottomLinks}>
                        <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
                        <Link href="/terms" className={styles.link}>Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
