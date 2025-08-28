import type { NavbarItem } from '../../../types/Layout/Navbar/NavbarItem';

/**
 * Array: navbarItems
 *
 * Contains all items for the main navigation bar of the application.
 * Each object represents a single navigation link, including:
 * - keyName: Unique key identifying the tab, restricted to valid NavbarTab values.
 * - to: Route path for navigation when the tab is clicked.
 * - label: Text displayed for the navigation link.
 * - icon: Bootstrap icon class used for visual representation.
 *
 * This array is used to dynamically render the navbar links and ensures
 * type safety via TypeScript, preventing invalid keys or missing fields.
 */
export const navbarItems: NavbarItem[] = [
  { keyName: 'products', to: '/products', label: 'Products', icon: 'house-door' },
  { keyName: 'about',    to: '/about',    label: 'About',    icon: 'info-circle' },
  { keyName: 'contact',  to: '/contact',  label: 'Contact',  icon: 'envelope' },
  { keyName: 'cart',     to: '/cart',     label: 'Cart',     icon: 'cart' },
];
