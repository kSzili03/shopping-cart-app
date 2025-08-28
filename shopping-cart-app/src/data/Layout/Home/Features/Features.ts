import type { CustomerFeature } from '../../../../types/Layout/Home/Feature/Feature';

/**
 * Array: features
 *
 * Contains the homepage feature highlights displayed as cards.
 * Each feature has:
 * - icon: Bootstrap icon class
 * - color: Text color class
 * - title: Feature title
 * - desc: Feature description
 */
export const features:CustomerFeature[] = [
  { icon: 'bi-stars', color: 'text-warning', title: 'Curated Quality', desc: 'Premium items from reliable brands.' },
  { icon: 'bi-truck', color: 'text-danger', title: 'Fast Delivery', desc: 'Trackable shipping with lightning speed.' },
  { icon: 'bi-chat-square-heart', color: 'text-success', title: 'Live Support', desc: 'Real help, real fast. Anytime.' },
];
