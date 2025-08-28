import type { TeamMember } from '../../../types/Layout/About/CompanyMember';

/**
 * Array: team
 *
 * Contains information about each team member, including:
 * - name: Full name
 * - role: Position or job title
 * - email: Contact email
 * - location: City and country
 * - picture: URL to profile picture
 */
export const team: TeamMember[] = [
  {
    name: 'John Doe',
    role: 'CEO & Founder',
    email: 'john.doe@example.com',
    location: 'New York, USA',
    picture: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    name: 'Jane Smith',
    role: 'Marketing Manager',
    email: 'jane.smith@example.com',
    location: 'London, UK',
    picture: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    name: 'Alice Johnson',
    role: 'Product Designer',
    email: 'alice.johnson@example.com',
    location: 'Berlin, Germany',
    picture: 'https://randomuser.me/api/portraits/women/3.jpg',
  },
  {
    name: 'Bob Brown',
    role: 'Lead Developer',
    email: 'bob.brown@example.com',
    location: 'Sydney, Australia',
    picture: 'https://randomuser.me/api/portraits/men/4.jpg',
  },
  {
    name: 'Charlie Davis',
    role: 'Customer Support',
    email: 'charlie.davis@example.com',
    location: 'Toronto, Canada',
    picture: 'https://randomuser.me/api/portraits/men/5.jpg',
  },
  {
    name: 'Sophia Lee',
    role: 'Operations Manager',
    email: 'sophia.lee@example.com',
    location: 'Tokyo, Japan',
    picture: 'https://randomuser.me/api/portraits/women/6.jpg',
  },
];
