import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { HeroItemCardProps } from '../../../../types/Layout/Home/Hero/HeroItem';

/**
 * Component: HeroItemCard
 *
 * Renders a single hero carousel slide.
 *
 * Props:
 * - item: HeroItem object to display
 * - active: Boolean indicating if this slide is active
 */
const HeroItemCard: React.FC<HeroItemCardProps> = ({ item, active }) => {
  const navigate = useNavigate();

  return (
    <div className={`carousel-item ${active ? 'active' : ''}`}>
      <img
        src={item.image}
        className="d-block w-100"
        alt={item.title}
        style={{ height: '70vh', objectFit: 'cover' }}
      />
      <div className="carousel-caption position-absolute top-50 start-50 translate-middle text-center w-100">
        <h1 className="display-4 mb-3 text-dark" style={{ textShadow: '3px 3px 6px rgba(255,255,255,0.7)' }}>
          {item.title}
        </h1>
        <p className="lead mb-4 text-light" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>
          {item.description}
        </p>
        <button
          className="btn btn-outline-light btn-lg mt-2 w-50"
          onClick={() => navigate('/products')}
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}
        >
          {item.buttonText}
        </button>
      </div>
    </div>
  );
};

export default HeroItemCard;
