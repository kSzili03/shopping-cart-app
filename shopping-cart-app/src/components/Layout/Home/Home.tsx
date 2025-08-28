import React from 'react';
import HeroBanner from './Hero/HeroBanner';
import FeaturesList from './Features/Features';
import ReviewsList from './Reviews/Reviews';

/**
 * Home Component
 *
 * Renders the homepage with:
 * - Hero banner carousel
 * - Feature highlights
 * - Customer testimonials
 */
const Home: React.FC = () => {
  return (
    <div>
      <HeroBanner />
      <div className="container py-4 bg-light shadow-sm rounded-4">
        <section style={{ borderRadius: '15px' }}>
          <FeaturesList />
          <ReviewsList />
        </section>
      </div>
    </div>
  );
};

export default Home;
