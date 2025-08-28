import React from 'react';
import FooterItemComponent from './FooterItem';
import FooterSocialItemComponent from './FooterSocialItem';
import { aboutLinks, productLinks } from '../../../data/Layout/Footer/FooterItems';
import { socialLinks } from '../../../data/Layout/Footer/FooterSocialItems';

/**
 * Component: Footer
 *
 * Renders the main footer section of the application.
 *
 * Notes:
 * - Footer is divided into three columns:
 *   1. About: contains 'About' and 'Contact' links
 *   2. Products: contains 'Products' and 'Cart' links
 *   3. Follow Us: contains social media links (Facebook, Instagram)
 * - Uses Bootstrap classes for layout and styling.
 * - Each link is rendered using FooterItemComponent or FooterSocialItemComponent.
 * - Footer bottom contains copyright text styled like nav-link for consistency.
 */
const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white mt-auto navbar-dark shadow-lg">
      <div className="container py-4">
        <div className="row text-center mb-2">

          {/* About Section */}
          <div className="col-md-4 d-flex flex-column align-items-center">
            <h6 className="mb-2 w-100 nav-link" style={{ fontSize: '0.9rem' }}>About</h6>
            <hr className="my-2 border-light w-100" />
            <ul className="navbar-nav mb-0 mt-2">
              {aboutLinks.map((item, idx) => (
                <li key={idx} className="nav-item">
                  <FooterItemComponent item={item} />
                </li>
              ))}
            </ul>
            <hr className="d-md-none my-2 border-light w-100" />
          </div>

          {/* Products Section */}
          <div className="col-md-4 d-flex flex-column align-items-center">
            <h6 className="mb-2 w-100 nav-link" style={{ fontSize: '0.9rem' }}>Products</h6>
            <hr className="my-2 border-light w-100" />
            <ul className="navbar-nav mb-0 mt-2">
              {productLinks.map((item, idx) => (
                <li key={idx} className="nav-item">
                  <FooterItemComponent item={item} />
                </li>
              ))}
            </ul>
            <hr className="d-md-none my-2 border-light w-100" />
          </div>

          {/* Social Media Section */}
          <div className="col-md-4 d-flex flex-column align-items-center">
            <h6 className="mb-2 w-100 nav-link" style={{ fontSize: '0.9rem' }}>Follow Us</h6>
            <hr className="my-2 border-light w-100" />
            <ul className="navbar-nav mb-0 mt-2">
              {socialLinks.map((item, idx) => (
                <li key={idx} className="nav-item">
                  <FooterSocialItemComponent item={item} />
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <hr className="my-3 border-light" />
        <div className="text-center nav-link" style={{ fontSize: '0.9rem', marginTop: '0.3rem' }}>
          © 2025 Shopping Cart App. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
