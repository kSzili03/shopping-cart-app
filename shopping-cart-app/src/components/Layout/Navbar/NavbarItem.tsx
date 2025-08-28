import React from 'react';
import { NavLink } from 'react-router-dom';
import type { NavbarItem as NavbarItemType } from '../../../types/Layout/Navbar/NavbarItem';

/**
 * Component: NavbarItem
 *
 * Renders a single item in the application's main navigation bar.
 *
 * Props:
 * - keyName: Unique key identifying the tab, must be a valid NavbarTab value.
 * - to: Route path to navigate when the tab is clicked.
 * - label: Text displayed for the link.
 * - icon: Bootstrap icon class for visual representation.
 *
 * This component is used within a map of navbar items to dynamically
 * render each navigation link while maintaining active state styling.
 */
const NavbarItem: React.FC<NavbarItemType> = ({ keyName, to, label, icon }) => {
  return (
    <li className="nav-item" key={keyName}>
      <NavLink
        to={to}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        <i className={`bi bi-${icon} me-2`}></i>
        {label}
      </NavLink>
    </li>
  );
};

export default NavbarItem;
