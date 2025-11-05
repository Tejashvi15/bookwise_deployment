import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const SearchInput = ({ isHomePage = false }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
     
      navigate(`/browse?search=${encodeURIComponent(query.trim())}`);
    }
  };
  
  const containerClass = isHomePage 
    ? "relative w-full max-w-xl" 
    : "relative hidden sm:block";
    
  const inputClass = isHomePage
    ? "w-full bg-secondary/80 backdrop-blur-sm border border-gray-700 rounded-full py-4 pl-12 pr-32 text-lg focus:outline-none focus:ring-2 focus:ring-accent"
    : "w-40 md:w-56 bg-secondary border border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent";

  const buttonClass = isHomePage
    ? "absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-gradient-start to-gradient-end text-white font-bold py-2 px-6 rounded-full hover:opacity-90 transition-opacity"
    : "hidden";

  return (
    <form onSubmit={handleSearch} className={containerClass}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for your next adventure..."
        className={inputClass}
      />
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      {isHomePage && <button type="submit" className={buttonClass}>Search</button>}
    </form>
  );
};

export default SearchInput;