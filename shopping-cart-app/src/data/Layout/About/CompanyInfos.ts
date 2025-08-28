import type { CompanyInfo } from '../../../types/Layout/About/CompanyInfo';

/**
 * Array: companyInfo
 *
 * Contains structured information about the company's core principles.
 * Each object represents a card for display purposes, including:
 * - title: The headline or name of the card (e.g., Mission, Vision, Values)
 * - description: A brief explanation of the content for this card
 * - icon: CSS class for an icon representing the card
 * - color: CSS class for the text color of the card
 *
 * This array is typically used in the About page to visually convey
 * the company's mission, vision, and core values to visitors.
 */
export const companyInfo: CompanyInfo[] = [
  {
    title: 'Our Mission',
    description: 'Excellence in every purchase, with premium products and seamless service.',
    icon: 'bi-flag',
    color: 'text-primary',
  },
  {
    title: 'Our Vision',
    description: 'To be your favorite webshop — trusted, loved, and always inspiring.',
    icon: 'bi-stars',
    color: 'text-success',
  },
  {
    title: 'Our Values',
    description: 'Integrity, care, speed, and dedication — every step of the way.',
    icon: 'bi-heart',
    color: 'text-info',
  },
];
