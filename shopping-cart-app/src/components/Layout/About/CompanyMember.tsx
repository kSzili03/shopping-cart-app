import React from 'react';
import type { TeamMemberCardProps } from '../../../types/Layout/About/CompanyMember';

/**
 * Component: TeamMemberCard
 *
 * Renders a card displaying an individual team member's information.
 * This includes their profile picture, name, role, email, and location.
 *
 * Props:
 * - member: TeamMember object containing the member's details
 */
const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => (
  <div className="col d-flex justify-content-center">
    <div className="card shadow-sm border-0 rounded-4 bg-light text-center w-100 p-3">
      {/* Profile Picture */}
      <img
        src={member.picture}
        alt={member.name}
        className="rounded-circle mx-auto mb-3 border"
        style={{ height: '100px', width: '100px', objectFit: 'cover' }}
      />

      {/* Card Body */}
      <div className="card-body">
        {/* Team Member Name */}
        <h5 className="card-title">{member.name}</h5>

        {/* Team Member Role */}
        <p className="card-text text-muted mb-1">{member.role}</p>

        {/* Team Member Email */}
        <p className="card-text small text-muted mb-0">
          <a href={`mailto:${member.email}`} className="text-decoration-none text-muted">
            <i className="bi bi-envelope me-1"></i>
            {member.email}
          </a>
        </p>

        {/* Team Member Location */}
        <p className="card-text small text-muted">
          <i className="bi bi-geo-alt me-1"></i>
          {member.location}
        </p>
      </div>
    </div>
  </div>
);

export default TeamMemberCard;
