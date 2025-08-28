/**
 * Interface: FooterSocialItem
 *
 * Defines a social footer element:
 * - Specifically for social media icons/links
 *
 * Properties:
 * - icon: Bootstrap icon class (e.g., "facebook", "twitter")
 * - href: URL for the social profile
 * - label: Optional text for accessibility or display
 */
export interface FooterSocialItem {
  icon: string;   // Bootstrap icon class (e.g., "facebook")
  href: string;   // URL for social profile
  label?: string; // Optional text for accessibility/display
}
