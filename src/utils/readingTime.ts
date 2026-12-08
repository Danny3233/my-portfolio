import type { Lang } from '../i18n/ui';

/**
 * Calculate reading time for a text content
 * @param text - The text content to analyze
 * @param wordsPerMinute - Average reading speed (default: 200)
 * @returns Reading time in minutes
 */
export function calculateReadingTime(text: string, wordsPerMinute: number = 200): number {
  const cleanText = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[#*_~\[\]()]/g, '');

  const words = cleanText.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

/**
 * Format reading time for display
 * @param minutes - Reading time in minutes
 * @param lang - Target locale ('vi' | 'en')
 * @returns Formatted string
 */
export function formatReadingTime(minutes: number, lang: Lang = 'vi'): string {
  if (lang === 'en') {
    return minutes === 1 ? '1 min read' : `${minutes} min read`;
  }
  return minutes === 1 ? '1 phút đọc' : `${minutes} phút đọc`;
}

/**
 * Get reading time with icon
 * @param text - The text content
 * @param lang - Target locale ('vi' | 'en')
 * @returns Formatted reading time with icon
 */
export function getReadingTimeWithIcon(text: string, lang: Lang = 'vi'): string {
  const minutes = calculateReadingTime(text);
  return `📖 ${formatReadingTime(minutes, lang)}`;
}
