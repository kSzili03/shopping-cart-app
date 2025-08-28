/**
 * Type: CustomerFeature
 *
 * Represents a single feature highlight displayed on the homepage or product page.
 *
 * Properties:
 * - icon: Bootstrap icon class name for the feature
 * - color: Text color class for the icon (e.g., "text-warning")
 * - title: Title of the feature
 * - desc: Description of the feature
 */
export type CustomerFeature = {
  icon: string;   // Bootstrap icon class name for the feature
  color: string;  // Text color class for the icon
  title: string;  // Title of the feature
  desc: string;   // Description of the feature
};
