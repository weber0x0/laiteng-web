import styles from '@/app/(website)/about/page.module.css'; // Reuse about page styles for consistency

export const metadata = {
    title: '隐私政策 | 涞腾医疗',
    description: '涞腾医疗隐私政策说明',
};

export default function PrivacyPage() {
    return (
        <div className={styles.container} style={{ padding: '120px 20px 60px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '40px', color: 'var(--color-text-primary)' }}>隐私政策</h1>

                <div style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <p style={{ marginBottom: '20px' }}>最后更新日期：2025年1月1日</p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>1. 信息收集</h2>
                    <p style={{ marginBottom: '16px' }}>
                        涞腾医疗（以下简称“我们”）尊重并保护所有使用我们网站服务的用户的个人隐私权。为了给您提供更准确、更有个性化的服务，我们会按照本隐私权政策的规定使用和披露您的个人信息。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>2. 信息使用</h2>
                    <p style={{ marginBottom: '16px' }}>
                        我们不会向任何无关第三方提供、出售、出租、分享或交易您的个人信息，除非事先得到您的许可，或该第三方和我们（含关联公司）单独或共同为您提供服务，且在该服务结束后，其将被禁止访问包括其以前能够访问的所有这些资料。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>3. 信息披露</h2>
                    <p style={{ marginBottom: '16px' }}>
                        在如下情况下，我们将依据您的个人意愿或法律的规定全部或部分的披露您的个人信息：
                        <br />(a) 经您事先同意，向第三方披露；
                        <br />(b) 为提供您所要求的产品和服务，而必须和第三方分享您的个人信息；
                        <br />(c) 根据法律的有关规定，或者行政或司法机构的要求，向第三方或者行政、司法机构披露。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>4. Cookie 的使用</h2>
                    <p style={{ marginBottom: '16px' }}>
                        在您未拒绝接受 cookies 的情况下，我们会在您的计算机上设定或取用 cookies，以便您能登录或使用依赖于 cookies 的服务或功能。
                    </p>
                </div>
            </div>
        </div>
    );
}
