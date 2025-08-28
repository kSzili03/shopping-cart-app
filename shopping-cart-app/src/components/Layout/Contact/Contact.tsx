import React from 'react';
import ContactForm from './ContactForm';

/**
 * Component: ContactUs
 *
 * Represents the Contact Us page layout.
 * 
 * This component is responsible for rendering:
 * 1. Page header with icon, title, and description.
 * 2. Centered contact form component for users to submit inquiries.
 *
 * Structure:
 * - Container with padding
 * - Header section (icon, heading, description)
 * - Contact form section (using ContactForm component)
 *
 * Styling notes:
 * - Uses Bootstrap classes for responsive layout, spacing, and typography
 * - Header is centered with max width for readability
 * - Form section is centered and constrained for medium and large screens
 */
const ContactUs: React.FC = () => (
  <div className="container py-5">
    {/* Header Section */}
    <div className="text-center mb-4 px-3 px-md-5">
      <i className="bi bi-chat-dots display-4 mb-3 text-info"></i>
      <h1 className="display-5 fw-bold">Contact Us</h1>
      <p className="fs-5 text-muted mt-3" style={{ maxWidth: '700px', margin: '0 auto' }}>
        Reach out to us! We’ll respond promptly.
      </p>
    </div>

    {/* Contact Form Section */}
    <div className="row justify-content-center">
      <div className="col-12 col-md-10 col-lg-7">
        <ContactForm />
      </div>
    </div>
  </div>
);

export default ContactUs;
