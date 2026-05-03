'use client';

import styles from './TeamSection.module.css';
import Image from 'next/image';
import { Linkedin, Mail } from 'lucide-react';

const TEAM = [
    {
        name: 'Dr. James Chen',
        role: 'Chief Medical Officer',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop',
        bio: 'Former military surgeon with 15 years of field experience in TCCC protocols.'
    },
    {
        name: 'Sarah Zhang',
        role: 'Head of R&D',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
        bio: 'Biomedical engineer specializing in advanced hemostatic materials.'
    },
    {
        name: 'Michael Ross',
        role: 'Global Operations',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop',
        bio: 'Expert in supply chain logistics for high-risk zones.'
    }
];

export default function TeamSection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Meet Our Experts</h2>
                    <p className={styles.subtitle}>
                        The minds behind our life-saving technologies.
                    </p>
                </div>

                <div className={styles.grid}>
                    {TEAM.map((member, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.name}>{member.name}</h3>
                                <div className={styles.role}>{member.role}</div>
                                <p className={styles.bio}>{member.bio}</p>
                                <div className={styles.social}>
                                    <button className={styles.socialLink} aria-label="LinkedIn">
                                        <Linkedin size={18} />
                                    </button>
                                    <button className={styles.socialLink} aria-label="Email">
                                        <Mail size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
