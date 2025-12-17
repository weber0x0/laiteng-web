import SolutionCard from '@/components/business/SolutionCard';
import styles from './page.module.css';

const solutions = [
    {
        id: 'military',
        title: 'Military Trauma Care',
        description: 'Tailored to modern warfare characteristics, we provide TCCC-compliant individual first aid kits, squad medical bags, and evacuation medical equipment to enhance battlefield survival rates.',
        image: 'https://images.unsplash.com/photo-1595182823676-e4142d76326e?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 'law-enforcement',
        title: 'Law Enforcement & SWAT',
        description: 'Tactical medical solutions customized for SWAT and frontline law enforcement personnel, balancing portability with treatment needs in high-risk environments.',
        image: 'https://images.unsplash.com/photo-1599468088019-33568c045353?q=80&w=1000&auto=format&fit=crop'
    },
    {
        id: 'ems',
        title: 'Emergency Medical Services & Fire',
        description: 'Efficient trauma management equipment for fire departments, disaster response teams, and pre-hospital emergency personnel to handle mass casualty incidents and complex rescue scenarios.',
        image: 'https://images.unsplash.com/photo-1516575334481-f85287c2c81d?q=80&w=1000&auto=format&fit=crop'
    }
];

export default function SolutionsPage() {
    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <h1 className={styles.title}>Industry Solutions</h1>
                <p className={styles.subtitle}>
                    We deeply understand the unique requirements of different combat and rescue scenarios, providing customized tactical medical solutions for global military, law enforcement, and emergency rescue organizations.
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
