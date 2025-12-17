import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import styles from './InfoHub.module.css';

interface FAQItem {
    question: string;
    answer: string;
}

interface NewsItem {
    title: string;
    summary: string;
    date: string; // YYYY-MM-DD
}

export interface InfoHubProps {
    faqs?: FAQItem[];
    news?: NewsItem[];
}

// Helper to format string date to {day, month}
const formatDate = (dateStr: string) => {
    try {
        const d = new Date(dateStr);
        const day = d.getDate().toString().padStart(2, '0');
        const month = d.toLocaleString('default', { month: 'short' }).toUpperCase();
        return { day, month };
    } catch (e) {
        return { day: '01', month: 'JAN' };
    }
};

export default function InfoHub({ faqs, news }: InfoHubProps) {
    const defaultFAQs: FAQItem[] = [
        { question: 'Does the Zeolite generate heat?', answer: 'No. Laiteng Generation 2 employs a pre-hydrated zeolite technology that eliminates the exothermic reaction found in older hemostats, ensuring zero risk of thermal burns.' },
        { question: 'Is it difficult to remove?', answer: 'Laiteng gauze and granules are designed for easy removal. They do not adhere aggressively to the tissue and can be irrigated out with saline during debridement.' },
        { question: 'What is the shelf life?', answer: '5 Years. Our products are vacuum-packed and sterilized specifically to withstand extreme temperature fluctuations (-20°C to +55°C) for long-term storage.' }
    ];

    const defaultNews: NewsItem[] = [
        { title: 'Laiteng Attends MEDICA 2025 in Düsseldorf', summary: 'Join us at Hall 6, Booth D12 to experience our new Gen 3 Chitosan range.', date: '2025-10-15' },
        { title: 'Strategic Partnership with Southeast Asian Defense Forces', summary: 'Laiteng Medical secures contract to supply 50,000 IFAK units.', date: '2025-09-02' },
        { title: 'New FDA Clearance Received for Gen 2 Granules', summary: 'Our rapid-response zeolite granules are now approved for US distribution.', date: '2025-08-20' }
    ];

    const displayFAQs = (faqs && faqs.length > 0) ? faqs : defaultFAQs;
    const displayNews = (news && news.length > 0) ? news : defaultNews;

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.grid}>

                    {/* FAQ Column */}
                    <div>
                        <h3 className={styles.columnTitle}>Technical FAQ</h3>
                        {displayFAQs.map((faq, idx) => (
                            <details key={idx} className={styles.faqItem} open={idx === 0}>
                                <summary className={styles.faqQuestion}>
                                    {faq.question}
                                    <ChevronDown size={16} />
                                </summary>
                                <div className={styles.faqAnswer}>
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>

                    {/* News Column */}
                    <div>
                        <h3 className={styles.columnTitle}>Latest Updates</h3>

                        {displayNews.map((item, idx) => {
                            const { day, month } = formatDate(item.date);
                            return (
                                <div key={idx} className={styles.newsItem}>
                                    <div className={styles.newsDate}>
                                        <b>{day}</b><span>{month}</span>
                                    </div>
                                    <div className={styles.newsContent}>
                                        <h4>{item.title}</h4>
                                        <p>{item.summary}</p>
                                    </div>
                                </div>
                            );
                        })}

                        <Link href="/news" className={styles.viewAllLink}>
                            View All News <ArrowRight size={14} />
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}
