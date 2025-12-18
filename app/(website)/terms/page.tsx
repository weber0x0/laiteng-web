import styles from '@/app/(website)/about/page.module.css';

export const metadata = {
    title: 'Terms of Service | Laiteng Medical',
    description: 'Laiteng Medical Website Terms of Service',
};

export default function TermsPage() {
    return (
        <div className={styles.container} style={{ padding: '120px 20px 60px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '40px', color: 'var(--color-text-primary)' }}>Terms of Service</h1>

                <div style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <p style={{ marginBottom: '20px' }}>Last Updated: January 1, 2025</p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>1. Acceptance of Terms</h2>
                    <p style={{ marginBottom: '16px' }}>
                        Welcome to the Laiteng Medical website. By accessing or using this website, you agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use this website.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>2. Intellectual Property</h2>
                    <p style={{ marginBottom: '16px' }}>
                        All content contained on this website (including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, data compilations, and software) is the property of Laiteng Medical or its content providers and is protected by international copyright laws.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>3. Product Descriptions</h2>
                    <p style={{ marginBottom: '16px' }}>
                        We attempt to describe our products as accurately as possible. However, we do not warrant that the product descriptions or other content on this website are accurate, complete, reliable, current, or error-free. If a product offered is not as described, your sole remedy is to return it in unused condition.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>4. Disclaimer</h2>
                    <p style={{ marginBottom: '16px' }}>
                        This website and all information, content, materials, products (including software), and services contained therein are provided on an &quot;as is&quot; and &quot;as available&quot; basis, unless otherwise specified in writing.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>5. Governing Law</h2>
                    <p style={{ marginBottom: '16px' }}>
                        By visiting this website, you agree that the laws of the People&apos;s Republic of China (without regard to conflict of law principles) shall govern these terms of use and any dispute of any kind that might arise between you and Laiteng Medical.
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>6. Contact Information</h2>
                    <p style={{ marginBottom: '16px' }}>
                        For any questions regarding these Terms of Service, please contact us at: sales@laiteng.com
                    </p>
                </div>
            </div>
        </div>
    );
}
