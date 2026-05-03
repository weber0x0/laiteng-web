/**
 * Clinical Data Page Types
 * Maps to 'clinicalPage' Sanity schema
 */

export interface ClinicalHero {
    title: string;
    subtitle: string;
    badge: string;
}

export interface ClinicalMetric {
    value: string;
    label: string;
    description: string;
    iconName: string; // Map from Sanity string to Lucide icon key
    color?: string;
}

export interface ClinicalPublication {
    title: string;
    journal: string;
    year: string;
    finding: string;
    link?: string;
}

export interface ClinicalCertification {
    name: string;
    description: string;
}

export interface ClinicalPageData {
    title?: string; // SEO Title
    hero?: ClinicalHero;
    keyMetrics?: ClinicalMetric[];
    publications?: ClinicalPublication[];
    certifications?: ClinicalCertification[];
}
