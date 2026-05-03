export const REVALIDATE_TIME = 3600; // 1 hour
export const PRODUCTS_PER_PAGE = 12;
export const DEFAULT_LOCALE = 'en';

export const SITE_CONFIG = {
    name: 'Laiteng Medical',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com',
    logo: '/logo.png', // Relative path is safer for internal usage
    googleVerification: 'verify_code_placeholder', // TODO: user to replace
};

export const CONTACT_INFO = {
    phone: '+86-21-12345678', // Placeholder
    email: 'info@laitengmed.com', // Placeholder
    address: 'Shanghai, China',
    social: {
        linkedin: 'https://www.linkedin.com/company/laiteng-medical',
        twitter: '@LaitengMedical',
    }
};
