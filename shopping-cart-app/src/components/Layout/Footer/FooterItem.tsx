import React from 'react';
import type { FooterItem as FooterItemType } from '../../../types/Layout/Footer/FooterItem';

/**
 * Component: FooterItem
 *
 * Renders a single standard footer element (link or text).
 *
 * Props:
 * - item: FooterItemType object containing:
 *   - label: Text to display
 *   - href (optional): URL to navigate if this is a clickable link
 *
 * Notes:
 * - If href is provided, renders an <a> tag with Bootstrap styling.
 * - If href is missing, renders a <span> for plain text.
 * - Uses "nav-link" class for consistent footer link appearance.
 */
const FooterItem: React.FC<{ item: FooterItemType }> = ({ item }) => {
  const { label, href } = item;

  if (href) {
    return (
      <a
        href={href}
        className="nav-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    );
  }

  return <span className="me-3">{label}</span>;
};

export default FooterItem;
