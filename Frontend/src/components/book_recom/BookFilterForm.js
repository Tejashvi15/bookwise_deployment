import React from 'react';
import { FiSearch } from 'react-icons/fi';

const BookFilterForm = ({
  genres,
  searchQuery,
  setSearchQuery,
  selectedGenre,
  setSelectedGenre,
  onSubmit,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      
    >
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        {/* Search Input */}
        <div className="flex-1 w-full relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, author, or keyword..."
            className="w-full bg-[#0b1120] border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>

        {/* Genre Dropdown */}
        <div className="w-full md:w-64 relative">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full appearance-none bg-black text-white border border-gray-700 rounded-lg py-3 px-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          >
            <option value="">All Genres</option>
            {Array.isArray(genres) &&
              genres.map((genre) => (
                <option key={genre.id || genre.name} value={genre.name}>
                  {genre.name}
                </option>
              ))}
          </select>

          {/* Dropdown Arrow */}
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </form>
  );
};

export default BookFilterForm;
