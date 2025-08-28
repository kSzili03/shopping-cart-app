import React from 'react';
import { features } from '../../../../data/Layout/Home/Features/Features';

/**
 * Component: FeaturesList
 *
 * Renders the homepage feature highlights as cards.
 */
const FeaturesList: React.FC = () => {
  return (
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {features.map(feature => (
        <div className="col" key={feature.title}>
          <div className="text-center p-4 rounded-4 h-100 shadow-sm bg-light">
            <i className={`bi ${feature.icon} display-5 ${feature.color} mb-3`} />
            <h5 className="fw-bold">{feature.title}</h5>
            <p className="text-muted">{feature.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturesList;
