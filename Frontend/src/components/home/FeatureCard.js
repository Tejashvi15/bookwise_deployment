import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="relative bg-secondary p-6 rounded-lg border border-gray-800 transition-all duration-300 group overflow-hidden">
     
      <div className="absolute top-0 left-0 h-full w-full bg-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-2xl"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary mb-5 border border-gray-700 text-accent">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;