/**
 * Interface: FooterItem
 *
 * Defines a standard footer element:
 * - Can be plain text or a clickable link
 *
 * Properties:
 * - label: Text to display in the footer element
 * - href: Optional URL if the element is a clickable link
 */
export interface FooterItem {
  label: string;  // Text to display
  href?: string;  // Optional URL for link
}
