import React from 'react';
import { FaBookOpen } from 'react-icons/fa';
import gridBg from '../../assets/grid-background.svg';

const BrowseHero = () => {
  return (
    <section
      className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-32"
      style={{
        backgroundImage: `url(${gridBg})`,
        backgroundRepeat: 'repeat',
      }}
    >
      
      <div className="absolute inset-0 bg-radial-gradient-blue" />

      {/* Content container */}
      <div className="container mx-auto relative z-10 flex flex-col items-center justify-center text-center">
        
        {/* Tag badge */}
        <div className="inline-flex items-center gap-2 bg-secondary text-sm px-4 py-2 rounded-full mb-6 border border-gray-700 transition-shadow duration-300 hover:shadow-[0_0_15px_#252482]">
          <FaBookOpen className="text-accent" style={{ color: '#0FC9F5' }} />
          <span>Explore the Library Universe</span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
          Browse Our{' '}
          <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
            Book Collection
          </span>
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl text-lg text-gray-400 mb-10 px-4">
          Find books from every genre — fiction, fantasy, technology, and more. 
          Filter and explore our vast collection to uncover your next favorite read.
        </p>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-primary to-transparent z-10"></div>
    </section>
  );
};

export default BrowseHero;
