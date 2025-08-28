import React from 'react';
import type { FooterSocialItem as FooterSocialItemType } from '../../../types/Layout/Footer/FooterSocialItem';

/**
 * Component: FooterSocialItem
 *
 * Renders a single social media element in the footer.
 *
 * Props:
 * - item: FooterSocialItemType object containing icon, href, and optional label
 *
 * Notes:
 * - Always rendered as <a> tag since social links must be clickable.
 * - icon specifies the Bootstrap icon to display.
 * - Optional label is used for screen readers or next to icon.
 * - aria-label ensures accessibility for screen readers.
 */
const FooterSocialItem: React.FC<{ item: FooterSocialItemType }> = ({ item }) => {
  const { icon, href, label } = item;

  return (
    <a
      href={href}
      className="nav-link"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ?? icon}
    >
      <i className={`bi bi-${icon} me-2`}></i>
      {label && <span>{label}</span>}
    </a>
  );
};

export default FooterSocialItem;
