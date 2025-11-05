import React, { useState, useEffect } from 'react';
import { useBookApi } from '../../hooks/useBookApi';
import BookGrid from '../book_recom/BookGrid';

const TopRatedSection = () => {
  const { homeBooks, isLoading, genres, fetchTopRatedBooks, fetchBookList } = useBookApi();
  const [activeGenre, setActiveGenre] = useState('All');

  useEffect(() => {
    if (activeGenre === 'All') {
      fetchTopRatedBooks(20);
    } else {
      fetchBookList(activeGenre, 7);
    }
  }, [activeGenre, fetchTopRatedBooks, fetchBookList]);

  const renderFilterTabs = () => {
    if (!genres || genres.length === 0) {
      return null;
    }

    const filterItems = [{ id: 'All', name: 'All' }, ...genres.slice(0, 5)];

    return (
      <div className="flex items-center justify-center gap-3 flex-wrap mb-12">
        {filterItems.map((item) => {
          const isActive = item.name === activeGenre;
          const buttonClass = `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105
            ${
              isActive
                ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white shadow-[0_0_15px_rgba(37,36,130,0.7)]'
                : 'bg-secondary text-gray-400 hover:bg-gray-800 hover:text-white'
            }`;

          const displayText = item.name.charAt(0).toUpperCase() + item.name.slice(1);

          return (
            <button key={item.id} onClick={() => setActiveGenre(item.name)} className={buttonClass}>
              {displayText}
            </button>
          );
        })}
      </div>
    );
  };


  return (
    <div className="bg-primary py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Community Favorites 🌟
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Discover reads curated by our community, just for you.
          </p>
        </div>
        
        {renderFilterTabs()}
        <BookGrid books={homeBooks} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default TopRatedSection;