import React from 'react';
import { team } from '../../../data/Layout/About/CompanyMembers';
import { companyInfo } from '../../../data/Layout/About/CompanyInfos';
import TeamMemberCard from './CompanyMember';
import CompanyInfoCard from './CompanyInfo';

/**
 * Component: AboutUs
 *
 * Renders the "About Us" page with:
 * - Header section
 * - Company info cards
 * - Team members
 *
 * Spacing is balanced so sections are equally distant
 * from the top, bottom, and from each other.
 */
const AboutUs: React.FC = () => (
  <div className="container py-4">
    {/* Header Section */}
    <div className="text-center mb-4 px-3 px-md-5">
      <i className="bi bi-info-circle display-4 mb-3 text-primary"></i>
      <h1 className="display-5 fw-bold">Who We Are</h1>
      <p
        className="fs-5 text-muted mt-3"
        style={{ maxWidth: '800px', margin: '0 auto' }}
      >
        Welcome to our online store — a place where innovation meets passion and
        quality is never compromised...
      </p>
    </div>

    {/* Company Info Section */}
    <div className="row row-cols-1 row-cols-md-3 g-4 mb-4">
      {companyInfo.map((info, idx) => (
        <CompanyInfoCard key={idx} info={info} />
      ))}
    </div>

    {/* Team Section */}
    <section className="py-4 bg-light border-top rounded-4">
      <h4 className="text-center fw-semibold mb-4">Meet Our Team</h4>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 px-3 px-md-5">
        {team.map((member, idx) => (
          <TeamMemberCard key={idx} member={member} />
        ))}
      </div>
    </section>
  </div>
);

export default AboutUs;
