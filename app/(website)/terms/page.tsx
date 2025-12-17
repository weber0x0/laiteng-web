import styles from '@/app/(website)/about/page.module.css'; // Reuse about page styles for consistency

export const metadata = {
    title: '服务条款 | 涞腾医疗',
    description: '涞腾医疗网站服务条款',
};

export default function TermsPage() {
    return (
        <div className={styles.container} style={{ padding: '120px 20px 60px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '40px', color: 'var(--color-text-primary)' }}>服务条款</h1>

                <div style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
                    <p style={{ marginBottom: '20px' }}>最后更新日期：2025年1月1日</p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>1. 条款接受</h2>
                    <p style={{ marginBottom: '16px' }}>
                        欢迎访问涞腾医疗网站。如果您访问或使用本网站，即表示您同意受这些条款和条件的约束。如果您不同意这些条款，请不要使用本网站。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>2. 知识产权</h2>
                    <p style={{ marginBottom: '16px' }}>
                        本网站包含的所有内容（包括但不限于文本、图形、徽标、图标、图像、音频剪辑、数字下载、数据汇编和软件）均为涞腾医疗或其内容提供商的财产，受国际版权法保护。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>3. 产品描述</h2>
                    <p style={{ marginBottom: '16px' }}>
                        我们尽可能准确地描述我们的产品。但是，我们不保证本网站上的产品描述或其他内容是准确、完整、可靠、最新或无错误的。如果提供的产品与描述不符，您唯一的补救措施是将其以未使用的状态退回。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>4. 免责声明</h2>
                    <p style={{ marginBottom: '16px' }}>
                        本网站及其中包含的所有信息、内容、材料、产品（包括软件）和服务是在“按原样”和“按可用”的基础上提供的，除非另有书面规定。
                    </p>

                    <h2 style={{ fontSize: '24px', fontWeight: '600', marginTop: '30px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>5. 适用法律</h2>
                    <p style={{ marginBottom: '16px' }}>
                        访问本网站，即表示您同意中华人民共和国法律（不考虑法律冲突原则）将管辖这些使用条件以及您与涞腾医疗之间可能发生的任何类型的争议。
                    </p>
                </div>
            </div>
        </div>
    );
}
