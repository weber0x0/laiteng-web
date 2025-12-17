import { Shield, Ambulance, Stethoscope } from 'lucide-react';

export interface SolutionStats {
    value: string;
    label: string;
}

export interface SolutionFAQ {
    question: string;
    answer: string;
}

export interface SolutionData {
    title: string;
    subtitle: string;
    icon: any;
    color: string;
    features: string[];
    description: string;
    stats: SolutionStats[];
    recommendedCategories: string[];
    faqs: SolutionFAQ[];
}

export const solutionsData: Record<string, SolutionData> = {
    'military': {
        title: 'Military Defense Solutions',
        subtitle: 'Battle-tested TCCC compliant gear for lethal combat environments.',
        icon: Shield,
        color: 'var(--color-primary)', // Was #1e3a8a
        features: [
            'CoTCCC Recommended Devices',
            'NSN Listed Products',
            'IR Signature Reduced Packaging',
            'Weather & Temperature Resistant'
        ],
        description: `
            Our military defense solutions are engineered for the harsh realities of modern combat. 
            Designed to meet the rigorous standards of Tactical Combat Casualty Care (TCCC), 
            our hemostatic agents and trauma kits provide immediate life-saving capabilities 
            at the point of injury.
        `,
        stats: [
            { value: '60%', label: 'Reduction in preventable deaths' },
            { value: '<60s', label: 'Average hemostasis time' },
            { value: '50+', label: 'Countries deployed' }
        ],
        recommendedCategories: ['hemorrhage-control', 'airway-management'],
        faqs: [
            { question: 'Are your products TCCC compliant?', answer: 'Yes, all our military products meet CoTCCC guidelines and are recommended for tactical combat casualty care.' },
            { question: 'Do you have NSN numbers?', answer: 'Yes, most of our military products are NSN listed for easy government procurement.' },
            { question: 'What certifications do you have?', answer: 'Our products hold CE, FDA, and ISO 13485 certifications.' }
        ]
    },
    'ems': {
        title: 'EMS & First Responders',
        subtitle: 'Rapid deployment tools for police, fire, and ambulance services.',
        icon: Ambulance,
        color: 'var(--color-accent)', // Was #dc2626
        features: [
            'Rapid Application Design',
            'Compact Carry Options',
            'Intuitive for Stressful Situations',
            'Cost-Effective Scalability'
        ],
        description: `
            Time is the most critical factor in emergency response. Our EMS solutions are 
            optimized for speed and ease of use, ensuring first responders can control 
            severe hemorrhage effectively before transport, significantly improving survival rates.
        `,
        stats: [
            { value: '3min', label: 'Average scene time saved' },
            { value: '92%', label: 'First-use success rate' },
            { value: '10K+', label: 'First responders trained' }
        ],
        recommendedCategories: ['hemorrhage-control', 'trauma-kits'],
        faqs: [
            { question: 'Are your products easy to use for non-medical personnel?', answer: 'Yes, our EMS products are designed for intuitive use even under stress, with clear instructions.' },
            { question: 'Do you offer training?', answer: 'We provide training materials and can arrange custom training sessions for larger orders.' },
            { question: 'What is the shelf life?', answer: 'Most products have a 3-5 year shelf life when stored properly.' }
        ]
    },
    'hospital': {
        title: 'Hospital & Surgical Care',
        subtitle: 'Advanced biodegradable hemostats for OR and ER applications.',
        icon: Stethoscope,
        color: 'var(--color-success)', // Was #059669
        features: [
            '100% Plant-Based Chitosan',
            'Fully Biodegradable (14 days)',
            'Bacteriostatic Properties',
            'Suitable for Internal Use'
        ],
        description: `
            Bridging the gap between pre-hospital efficiency and surgical precision. 
            Our hospital-grade hemostats offer rapid bleeding control for trauma centers 
            and surgical suites, with fully biodegradable formulations that minimize 
            post-operative complications.
        `,
        stats: [
            { value: '14', label: 'Days to full biodegradation' },
            { value: '99.9%', label: 'Biocompatibility rate' },
            { value: '200+', label: 'Hospital partners' }
        ],
        recommendedCategories: ['hemorrhage-control'],
        faqs: [
            { question: 'Are the products suitable for internal use?', answer: 'Yes, our chitosan-based hemostats are designed for both external and internal surgical applications.' },
            { question: 'Are the products fully biodegradable?', answer: 'Yes, our chitosan products biodegrade within 14 days, eliminating the need for removal.' },
            { question: 'Do you offer sterile packaging?', answer: 'All surgical products come in sterile, individually sealed packaging.' }
        ]
    }
};
