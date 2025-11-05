import React from 'react';
import BookCard from './/BookCard'; 
import LoadingSpinner from '../layout/LoadingSpinner';

const BookGrid = ({ books, isLoading, error }) => {

  if (isLoading) {
    return <LoadingSpinner />;
  }

 
  if (error) {
    // Themed error message
    return <p className="text-center text-red-400 bg-secondary p-4 rounded-lg border border-red-900">{error}</p>;
  }

 
  if (!books || books.length === 0) {
    
    return <p className="text-center text-gray-400 bg-secondary p-4 rounded-lg">No books found. Try adjusting your filters!</p>;
  }

  // --- Main Grid Render ---
  return (
    
    <div className="relative">
      <div className="absolute -inset-20 bg-gradient-to-r from-gradient-start to-accent opacity-10 blur-3xl -z-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {books.map((book, index) => (
         
          <div 
            key={book.book_id || book.title}
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }} 
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookGrid;