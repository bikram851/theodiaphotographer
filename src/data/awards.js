/**
 * Admin-friendly Awards & Recognition collection.
 *
 * IMPORTANT: Never add fabricated awards or achievements.
 * Add only verified awards, certificates, trophies, or official press features.
 *
 * Schema for each verified entry:
 * {
 *   id: 'unique-slug',
 *   title: 'Official Award or Recognition Title',
 *   organization: 'Awarding Body / Publication',
 *   category: 'Wedding | Portrait | Fashion | Fine Art | Editorial',
 *   year: '2026',
 *   featured: true | false,
 *   badgeType: 'Trophy' | 'Certificate' | 'Laurel' | 'Publication',
 *   image: 'https://... (official certificate, trophy, or badge image)',
 *   officialUrl: 'https://... (link to official award page or feature)',
 *   summary: 'Short verified citation or jury note.'
 * }
 */
export const AWARDS_COLLECTION = [];
