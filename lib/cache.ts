/**
 * Unified Cache Configuration
 * 
 * Centralized cache settings for all data fetching operations.
 * This ensures consistent caching behavior across the application.
 */

export const CACHE_CONFIG = {
    // Site-wide settings (rarely change)
    SITE_SETTINGS: {
        revalidate: 3600,  // 1 hour
        tags: ['site-settings']
    },

    // Product data (moderate change frequency)
    PRODUCTS: {
        revalidate: 300,   // 5 minutes
        tags: ['products']
    },

    // Product detail pages
    PRODUCT_DETAIL: {
        revalidate: 3600,  // 1 hour (individual pages change less frequently)
        tags: ['product-detail']
    },

    // Category data
    CATEGORIES: {
        revalidate: 1800,  // 30 minutes
        tags: ['categories']
    },

    // Homepage data
    HOMEPAGE: {
        revalidate: 600,   // 10 minutes
        tags: ['homepage']
    },

    // Blog posts
    BLOG: {
        revalidate: 300,   // 5 minutes
        tags: ['blog']
    },

    // Static pages (about, contact, etc.)
    STATIC_PAGES: {
        revalidate: 3600,  // 1 hour
        tags: ['static-pages']
    },

    // Real-time data (no cache)
    REALTIME: {
        revalidate: 0,
        tags: []
    }
} as const;

// Type for cache config keys
export type CacheConfigKey = keyof typeof CACHE_CONFIG;

/**
 * Get Next.js fetch options for a specific cache configuration
 */
export function getCacheOptions(key: CacheConfigKey) {
    const config = CACHE_CONFIG[key];
    return {
        next: {
            revalidate: config.revalidate,
            tags: config.tags
        }
    };
}

/**
 * Helper to create fetch options with custom revalidation
 */
export function createCacheOptions(revalidate: number, tags: string[] = []) {
    return {
        next: {
            revalidate,
            tags
        }
    };
}
