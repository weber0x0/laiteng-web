import styles from '@/app/(website)/about/page.module.css';

export const metadata = {
    title: 'Privacy Policy | Laiteng Medical',
    description: 'Laiteng Medical Privacy Policy Statement',
};

export default function PrivacyPage() {
    return (
        <div className={styles.container} style={{ padding: '120px 20px 60px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '40px', color: 'var(--color-text-primary)' }}>Privacy Policy</h1>

                <div style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <p style={{ marginBottom: '20px' }}>Last Updated: January 1, 2025</p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>1. Information Collection</h2>
                    <p style={{ marginBottom: '16px' }}>
                        Laiteng Medical (&quot;we&quot; or &quot;us&quot;) respects and protects the personal privacy of all users of our website services. To provide you with more accurate and personalized services, we will use and disclose your personal information in accordance with this Privacy Policy.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>2. Information Usage</h2>
                    <p style={{ marginBottom: '16px' }}>
                        We will not provide, sell, rent, share, or trade your personal information to any unrelated third party unless we have obtained your prior permission, or that third party and we (including our affiliates) provide services to you individually or jointly, and after the end of such services, they will be prohibited from accessing all such information, including that which they were previously able to access.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>3. Information Disclosure</h2>
                    <p style={{ marginBottom: '16px' }}>
                        Under the following circumstances, we will disclose your personal information in whole or in part based on your personal wishes or legal requirements:
                        <br />(a) With your prior consent, disclosed to third parties;
                        <br />(b) To provide the products and services you have requested, it is necessary to share your personal information with third parties;
                        <br />(c) Disclosed to third parties or administrative or judicial authorities in accordance with relevant legal provisions or requirements of administrative or judicial authorities.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>4. Cookie Usage</h2>
                    <p style={{ marginBottom: '16px' }}>
                        If you have not refused to accept cookies, we will set or access cookies on your computer so that you can log in or use services or features that rely on cookies.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>5. Contact Us</h2>
                    <p style={{ marginBottom: '16px' }}>
                        If you have any questions about this Privacy Policy, please contact us at: sales@laiteng.com
                    </p>
                </div>
            </div>
        </div>
    );
}
