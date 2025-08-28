import type { FooterItem } from '../../../types/Layout/Footer/FooterItem';

/**
 * Array: aboutLinks
 *
 * Contains links related to the "About" section of the footer.
 * Each item has:
 * - label: The text displayed for the link
 * - href: The route or URL the link points to
 */
export const aboutLinks: FooterItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Array: productLinks
 *
 * Contains links related to the "Products" section of the footer.
 * Each item has:
 * - label: The text displayed for the link
 * - href: The route or URL the link points to
 */
export const productLinks: FooterItem[] = [
  { label: 'Cart', href: '/cart' },
  { label: 'Products', href: '/products' },
];
