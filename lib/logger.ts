/**
 * Development-only logger utility
 * Prevents console.log pollution in production builds
 */

const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
    debug: (...args: unknown[]) => {
        if (isDevelopment) {
            console.log('[DEBUG]', ...args);
        }
    },

    info: (...args: unknown[]) => {
        if (isDevelopment) {
            console.info('[INFO]', ...args);
        }
    },

    warn: (...args: unknown[]) => {
        console.warn('[WARN]', ...args);
    },

    error: (...args: unknown[]) => {
        console.error('[ERROR]', ...args);
    },

    // AI-specific logger with emoji prefix
    ai: {
        debug: (...args: unknown[]) => {
            if (isDevelopment) {
                console.log('🔵 [AI Debug]', ...args);
            }
        },
        success: (...args: unknown[]) => {
            if (isDevelopment) {
                console.log('✅ [AI]', ...args);
            }
        },
        error: (...args: unknown[]) => {
            console.error('❌ [AI]', ...args);
        },
    },

    // Form-specific logger
    form: {
        debug: (...args: unknown[]) => {
            if (isDevelopment) {
                console.log('🔵 [Form]', ...args);
            }
        },
        test: (...args: unknown[]) => {
            if (isDevelopment) {
                console.log('🧪 [TEST]', ...args);
            }
        },
    },
};
