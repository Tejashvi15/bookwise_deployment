import React from 'react';

// Component imports
import Hero from '../components/home/Hero.js';
import Features from '../components/home/Features.js';
import TopRatedSection from '../components/home/TopRatedSection.js';
import gridBg from '../assets/grid-background.svg';

const Home = () => {
  return (
    <div>
      {/* Upper Section: Hero with the grid background */}
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${gridBg})`,
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="absolute inset-0 bg-radial-gradient-blue" />
        <div className="container mx-auto relative z-10">
          <Hero />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-primary to-transparent z-10"></div>
      </div>

      {/* Middle Section: "Top Rated Books" with Filters */}
      <TopRatedSection />

      {/* Lower Section: Features with a solid background */}
      <div className="bg-primary">
        <div className="container mx-auto">
          <Features />
        </div>
      </div>
    </div>
  );
};

export default Home;
