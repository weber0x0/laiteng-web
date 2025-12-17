import ScrollReveal from '../ui/ScrollReveal';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        quote: "Switched from competitor to Laiteng Gen 2 — hemostasis time dropped from 3 min to under 60 sec. Zero thermal injuries.",
        author: "Medical Logistics Officer, Eastern European Defense Force"
    },
    {
        quote: "Reliable OEM partner. Fast turnaround, competitive MOQ, all regulatory docs ready.",
        author: "CEO, Medical Distributor, Middle East"
    },
    {
        quote: "Finally a zeolite product that doesn't burn. Our medics trust it completely.",
        author: "Training Director, National EMS Agency, Southeast Asia"
    }
];

export interface Testimonial {
    quote: string;
    author: string;
}

interface TestimonialsProps {
    title?: string;
    items?: Testimonial[];
}

export default function Testimonials({ title = "What Our Partners Say", items = testimonials }: TestimonialsProps) {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <ScrollReveal>
                    <div className={styles.header}>
                        <h2 className={styles.title}>{title}</h2>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {items.map((t, i) => {
                        const delay = ((i + 1) * 100) as 100 | 200 | 300; // Type assertion safe here for small arrays
                        return (
                            <ScrollReveal key={i} delay={delay} width="auto">
                                <div className={styles.card}>
                                    <div className={styles.stars}>★★★★★</div>
                                    <p className={styles.quote}>"{t.quote}"</p>
                                    <div className={styles.author}>— {t.author}</div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
