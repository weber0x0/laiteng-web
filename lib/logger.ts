/**
 * Development-only logger utility
 * Prevents console.log pollution in production builds
 */

const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
    debug: (...args: any[]) => {
        if (isDevelopment) {
            console.log('[DEBUG]', ...args);
        }
    },

    info: (...args: any[]) => {
        if (isDevelopment) {
            console.info('[INFO]', ...args);
        }
    },

    warn: (...args: any[]) => {
        console.warn('[WARN]', ...args);
    },

    error: (...args: any[]) => {
        console.error('[ERROR]', ...args);
    },

    // AI-specific logger with emoji prefix
    ai: {
        debug: (...args: any[]) => {
            if (isDevelopment) {
                console.log('🔵 [AI Debug]', ...args);
            }
        },
        success: (...args: any[]) => {
            if (isDevelopment) {
                console.log('✅ [AI]', ...args);
            }
        },
        error: (...args: any[]) => {
            console.error('❌ [AI]', ...args);
        },
    },

    // Form-specific logger
    form: {
        debug: (...args: any[]) => {
            if (isDevelopment) {
                console.log('🔵 [Form]', ...args);
            }
        },
        test: (...args: any[]) => {
            if (isDevelopment) {
                console.log('🧪 [TEST]', ...args);
            }
        },
    },
};
