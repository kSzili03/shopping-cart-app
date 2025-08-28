import React from 'react';
import type { CompanyInfoCardProps } from '../../../types/Layout/About/CompanyInfo';

/**
 * Component: CompanyInfoCard
 *
 * Renders a card displaying company information such as mission, vision, or values.
 *
 * Props:
 * - info: CompanyInfo object containing the title, description, icon, and optional color
 */
const CompanyInfoCard: React.FC<CompanyInfoCardProps> = ({ info }) => (
  <div className="col">
    <div className="card h-100 shadow-sm border-0 text-center p-4 bg-light rounded-4">
      {/* Icon for the card */}
      <i className={`bi ${info.icon} display-4 ${info.color ?? ''} mb-3`}></i>

      {/* Title of the card (e.g., Mission, Vision, Values) */}
      <h5 className="card-title">{info.title}</h5>

      {/* Description or content */}
      <p className="card-text text-muted">{info.description}</p>
    </div>
  </div>
);

export default CompanyInfoCard;
