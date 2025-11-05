import React from 'react';
import { FiCpu } from 'react-icons/fi';
import SearchInput from '../common/SearchInput';

const Hero = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center pt-20 pb-24 md:pt-32 md:pb-32">
      <div className="inline-flex items-center gap-2 bg-secondary text-sm px-4 py-2 rounded-full mb-6 border border-gray-700 transition-shadow duration-300 hover:shadow-[0_0_15px_#252482]">
        <FiCpu className="text-accent" style={{ color: '#0FC9F5' }} />
        <span>AI-Powered Recommendations</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold mb-4">
        Discover Your Next{' '}
        <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
          Great Read
        </span>
      </h1>

      <p className="max-w-2xl text-lg text-gray-400 mb-10">
        Explore thousands of books with personalized recommendations, AI-powered
        summaries, and curated collections just for you.
      </p>

      <div className="w-full max-w-lg relative">
         <SearchInput isHomePage={true} />
      </div>
    </div>
  );
};

export default Hero;