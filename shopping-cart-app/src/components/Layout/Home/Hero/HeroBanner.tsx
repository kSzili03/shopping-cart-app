import React, { useState, useEffect } from 'react';
import { heroItems } from '../../../../data/Layout/Home/Hero/HeroItems';
import HeroItemCard from './HeroItem';

/**
 * HeroBanner Component
 *
 * A responsive carousel that cycles through promotional items.
 * Uses HeroItemCard for individual slides.
 *
 * Props:
 * - onTabChange: Callback function for tab switching
 */
const HeroBanner: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveIndex(prev => (prev + 1) % heroItems.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner py-5">
        {heroItems.map((item, index) => (
          <HeroItemCard key={index} item={item} active={index === activeIndex} />
        ))}
      </div>

      {/* Carousel Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default HeroBanner;
