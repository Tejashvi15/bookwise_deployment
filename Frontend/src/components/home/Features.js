import React from 'react';
import FeatureCard from './FeatureCard.js';
import { FiZap, FiBookOpen, FiStar, FiUsers, FiBookmark, FiMessageSquare } from 'react-icons/fi';

const Features = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose BookWise?</h2>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            Everything you need for your reading journey, powered by AI and designed for discovery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<FiZap size={24} style={{ color: '#0FC9F5' }} />}
            title="Smart Recommendations"
            description="Our AI understands your taste to suggest books you'll genuinely love, uncovering hidden gems and popular hits alike."
          />
          <FeatureCard
            icon={<FiBookOpen size={24} style={{ color: '#0FC9F5' }} />}
            title="Instant AI Summaries"
            description="Get the key insights from any book in minutes. Perfect for deciding if a book is right for you or for a quick refresh."
          />
          <FeatureCard
            icon={<FiStar size={24} style={{ color: '#0FC9F5' }} />}
            title="Curated Collections"
            description="Explore hand-picked lists based on genres, moods, and trending topics to easily find your next amazing read."
          />
          <FeatureCard
            icon={<FiBookmark size={24} style={{ color: '#0FC9F5' }} />}
            title="Personalized Shelves"
            description="Organize your literary world. Create custom shelves like 'Want to Read' or 'Favorites' to track your journey."
          />
          <FeatureCard
            icon={<FiMessageSquare size={24} style={{ color: '#0FC9F5' }} />}
            title="Community Reviews"
            description="Read authentic reviews from fellow book lovers and share your own thoughts to help others discover new stories."
          />
          <FeatureCard
            icon={<FiUsers size={24} style={{ color: '#0FC9F5' }} />}
            title="Reading Goals"
            description="Set and track your personal reading goals for the year. Stay motivated and celebrate your achievements with us."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;