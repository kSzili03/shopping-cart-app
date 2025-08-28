import type { NavbarTab } from './Navbar';

/**
 * Interface: NavbarItem
 *
 * Defines the structure of a single item in the application's main navigation bar.
 *
 * Properties:
 * - keyName: Unique identifier for the tab, must be one of the predefined NavbarTab values.
 *            Ensures type safety and valid tab references.
 * - to: Route path for navigation when the tab is clicked.
 * - label: Text displayed in the navbar for this tab.
 * - icon: Bootstrap icon class name representing the tab visually.
 */
export interface NavbarItem {
  keyName: NavbarTab;  // Unique key identifying the tab
  to: string;          // Route path
  label: string;       // Display label in the navbar
  icon: string;        // Bootstrap icon class name
}
