/**
 * Utility functions for text processing
 */

/**
 * Strips HTML tags from a string and returns plain text
 * @param html - HTML string to strip
 * @returns Plain text without HTML tags
 */
export function stripHtml(html: string): string {
    if (!html) return '';
    // Remove HTML tags
    return html
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
}

/**
 * Truncates text to a specified length, adding ellipsis if needed
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number): string {
    if (!text || text.length <= maxLength) return text || '';
    return text.substring(0, maxLength).trim() + '...';
}

/**
 * Strips HTML and truncates text
 * @param html - HTML string
 * @param maxLength - Maximum length
 * @returns Plain text, truncated
 */
export function stripAndTruncate(html: string, maxLength: number): string {
    return truncateText(stripHtml(html), maxLength);
}
