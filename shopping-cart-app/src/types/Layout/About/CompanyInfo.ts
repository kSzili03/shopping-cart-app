/**
 * Type: CompanyInfo
 *
 * Represents a single company info card such as Mission, Vision, or Values.
 *
 * Properties:
 * - title: Title of the card (e.g., "Our Mission")
 * - description: Detailed description text
 * - icon: Bootstrap icon class for visual representation
 * - color: Optional color class for the icon
 */
export interface CompanyInfo {
  title: string;        // Title of the card
  description: string;  // Detailed description
  icon: string;         // Bootstrap icon class
  color?: string;       // Optional color class for the icon
}

/**
 * Props for CompanyInfoCard component
 *
 * Properties:
 * - info: CompanyInfo object containing the info to display
 */
export interface CompanyInfoCardProps {
  info: CompanyInfo;    // Info for a single card
}
