/**
 * Interface: TeamMember
 *
 * Defines the structure of a team member object used throughout the application.
 *
 * Properties:
 * - name: Full name of the team member (e.g., "John Doe").
 * - role: Official position or job title of the team member (e.g., "CEO", "Marketing Manager").
 * - email: Contact email address for the team member.
 * - location: Geographical location of the team member (city, country).
 * - picture: URL pointing to the team member's profile image.
 */
export interface TeamMember {
  name: string;      // Full name of the team member
  role: string;      // Job title or position
  email: string;     // Contact email address
  location: string;  // Physical location (city/country)
  picture: string;   // Profile picture URL
}

/**
 * Props for TeamMemberCard component
 *
 * Properties:
 * - member: TeamMember object containing the member's details
 */
export interface TeamMemberCardProps {
  member: TeamMember;  // Team member data
}
