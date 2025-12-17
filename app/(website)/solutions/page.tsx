import SolutionCard from '@/components/business/SolutionCard';
import styles from './page.module.css';

const solutions = [
    {
        id: 'military',
        title: '军事战伤救治 (Military)',
        description: '针对现代战争特点，提供符合 TCCC 标准的单兵急救包、班组急救箱及后送医疗设备，提升战场生存率。',
        image: 'https://images.unsplash.com/photo-1595182823676-e4142d76326e?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 'law-enforcement',
        title: '执法与特警 (Law Enforcement)',
        description: '为特警 (SWAT) 和一线执法人员定制的战术急救解决方案，兼顾便携性与高风险环境下的救治需求。',
        image: 'https://images.unsplash.com/photo-1599468088019-33568c045353?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 'ems',
        title: '应急救援 (EMS & Fire)',
        description: '为消防、灾难救援队及院前急救人员提供的高效创伤处理装备，应对大规模伤亡事件及复杂救援场景。',
        image: 'https://images.unsplash.com/photo-1516575334481-f85287c2c81d?q=80&w=1000&auto=format&fit=crop'
    }
];

export default function SolutionsPage() {
    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <h1 className={styles.title}>行业解决方案</h1>
                <p className={styles.subtitle}>
                    我们深入理解不同作战与救援场景的特殊需求，为全球军事、执法及应急救援机构提供定制化的战术医疗解决方案。
                </p>
            </div>

            <div className={styles.grid}>
                {solutions.map((solution) => (
                    <SolutionCard
                        key={solution.id}
                        id={solution.id}
                        title={solution.title}
                        description={solution.description}
                        image={solution.image}
                    />
                ))}
            </div>
        </div>
    );
}
