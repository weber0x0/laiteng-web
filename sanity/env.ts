/**
 * Environment Variable Validation & Configuration
 * 
 * This module provides type-safe access to all required environment variables
 * with comprehensive validation and clear error messages.
 */

// Check if we're on the server or client
const isServer = typeof window === 'undefined';

// Define required and optional environment variables
const REQUIRED_ENV_VARS = [
    'NEXT_PUBLIC_SANITY_PROJECT_ID',
] as const;

const OPTIONAL_ENV_VARS = [
    'NEXT_PUBLIC_SANITY_API_VERSION',
    'NEXT_PUBLIC_SANITY_DATASET',
    'NEXT_PUBLIC_SITE_URL',
    'SANITY_API_TOKEN',
] as const;

type RequiredEnvVar = typeof REQUIRED_ENV_VARS[number];
type OptionalEnvVar = typeof OPTIONAL_ENV_VARS[number];
type EnvVar = RequiredEnvVar | OptionalEnvVar;

/**
 * Get an environment variable with validation
 * @param key - The environment variable name
 * @param required - Whether the variable is required (throws if missing on server)
 * @param defaultValue - Default value for optional variables
 */
function getEnvVar(key: EnvVar, required: boolean = true, defaultValue: string = ''): string {
    const value = process.env[key];

    if (required && !value) {
        // Only throw on server-side, warn on client
        if (isServer) {
            throw new Error(
                `[ENV ERROR] Missing required environment variable: ${key}\n` +
                `Please add it to your .env.local file or deployment environment.`
            );
        } else {
            console.warn(`[ENV] Missing ${key}, using fallback.`);
        }
    }

    return value || defaultValue;
}

// Validate all required environment variables at module load time (server only)
function validateRequiredEnvVars(): void {
    // Skip validation on client-side to prevent hydration issues
    if (!isServer) {
        return;
    }

    const missing: string[] = [];

    for (const key of REQUIRED_ENV_VARS) {
        if (!process.env[key]) {
            missing.push(key);
        }
    }

    if (missing.length > 0) {
        throw new Error(
            `[ENV ERROR] Missing required environment variables:\n` +
            missing.map(k => `  - ${k}`).join('\n') +
            `\n\nPlease add them to your .env.local file.`
        );
    }
}

// Run validation (only on server)
validateRequiredEnvVars();

// Export validated environment variables with fallbacks for client-side
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-29';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://laitengmed.com';

// CDN configuration based on environment
export const useCdn = process.env.NODE_ENV === 'production';

// Export a helper for checking if we're in development
export const isDevelopment = process.env.NODE_ENV === 'development';
