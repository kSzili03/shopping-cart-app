import type { FooterSocialItem } from '../../../types/Layout/Footer/FooterSocialItem';

/**
 * Array: socialLinks
 *
 * Contains social media links for the footer section.
 * Each item has:
 * - icon: The Bootstrap icon class representing the social media platform
 * - href: The external URL to the social media profile
 * - label: Optional label or name of the social media platform
 */
export const socialLinks: FooterSocialItem[] = [
  { icon: 'facebook', href: 'https://facebook.com', label: 'Facebook' },
  { icon: 'instagram', href: 'https://instagram.com', label: 'Instagram' },
];
