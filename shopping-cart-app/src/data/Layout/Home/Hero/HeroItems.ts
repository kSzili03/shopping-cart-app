import type { HeroItem } from '../../../../types/Layout/Home/Hero/HeroItem';

/**
 * Array: heroItems
 *
 * Contains the carousel items displayed in the HeroBanner component.
 * Each item includes:
 * - title: Main headline
 * - description: Short description of the item
 * - image: URL of the hero image
 * - buttonText: Text for the call-to-action button
 */
export const heroItems: HeroItem[] = [
  {
    title: 'Elegant Jewelry',
    description: 'Discover our premium collection of elegant jewelry, combining sophistication and luxury.',
    image: 'https://images.unsplash.com/photo-1675621992666-99080f3277c7?q=80&w=1170&auto=format&fit=crop',
    buttonText: 'Shop Jewelry',
  },
  {
    title: 'Luxury Clothes',
    description: 'Elevate your style with our premium clothing collection!',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1170&auto=format&fit=crop',
    buttonText: 'Shop Clothes',
  },
  {
    title: 'Electronics',
    description: 'Browse our latest electronics to make your life easier and more exciting.',
    image: 'https://images.unsplash.com/photo-1629317443302-7c496cca44d5?q=80&w=1074&auto=format&fit=crop',
    buttonText: 'Shop Electronics',
  },
];
