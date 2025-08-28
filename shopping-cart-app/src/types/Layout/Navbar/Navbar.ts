/**
 * All possible navigation tabs in the application.
 * This type is used to strictly control which keys are valid for
 * `NavbarItem` objects, ensuring that only predefined tabs can
 * be used in the navigation bar. Each string represents a
 * specific section or page of the app:
 * - 'products': The products listing page
 * - 'cart': The shopping cart page
 * - 'contact': The contact information or support page
 * - 'about': The about or company info page
 */
export type NavbarTab = 'products' | 'cart' | 'contact' | 'about';
