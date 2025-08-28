import React from 'react';
import { Link } from 'react-router-dom';
import NavbarItem from './NavbarItem';
import { navbarItems } from '../../../data/Layout/Navbar/NavbarItems';

/**
 * Component: Navbar
 *
 * Renders the main navigation bar for the application.
 *
 * This component displays the logo and dynamically maps through
 * the `navbarItems` array imported from a data file to render
 * each link using the NavbarItem component.
 *
 * The navbar is responsive, includes a collapsible menu for smaller screens,
 * and highlights the active tab based on the current route.
 *
 * Local State / Props: None
 *
 * Notes:
 * - `navbarItems` contains all navigation items, their routes, labels, and icons.
 * - Each item is passed to NavbarItem component using spread props.
 */
const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-lg">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand text-white fw-semibold" to="/">
          Shopping Cart App
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {navbarItems.map(item => (
              <NavbarItem
                key={item.keyName}
                {...item} // Spread all props to the NavbarItem component
              />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
