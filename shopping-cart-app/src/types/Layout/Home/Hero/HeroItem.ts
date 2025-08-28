/**
 * Type: HeroItem
 *
 * Represents a single slide in the homepage hero carousel.
 *
 * Properties:
 * - title: Main headline of the slide
 * - description: Short description of the slide
 * - image: URL of the hero image
 * - buttonText: Text for the call-to-action button
 */
export type HeroItem = {
  title: string;        // Main headline of the slide
  description: string;  // Short description of the slide
  image: string;        // URL of the hero image
  buttonText: string;   // Text for the call-to-action button
};

/**
 * Props for the HeroItemCard component
 *
 * Properties:
 * - item: HeroItem object to display
 * - active: Boolean indicating if this slide is active
 */
export interface HeroItemCardProps {
  item: HeroItem;       // HeroItem object to display
  active: boolean;      // Indicates if this slide is active
}
