import styles from './ValueProposition.module.css';

const valueProps = [
    { title: 'TCCC标准', desc: '严格遵循战术战伤救治指南的器材配置' },
    { title: '实战验证', desc: '基于真实战场数据的产品设计与改进' },
    { title: '全谱系覆盖', desc: '提供从单兵急救到后送护理的11大类全系产品' },
    { title: '训战一体', desc: '提供与实战装备完全一致的训练模拟器材' },
];

export default function ValueProposition() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>为什么选择涞腾医疗？</h2>
                <div className={styles.grid}>
                    {valueProps.map((item, i) => (
                        <div key={i} className={styles.card}>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
