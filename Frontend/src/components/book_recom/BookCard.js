import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const BookCard = ({ book }) => {
  const coverImage = book.image_url || 'https://via.placeholder.com/200x300.png?text=No+Image';

  return (

    <Link 
      to={`/book/${book.book_id}`}
      className="group block"
      style={{ perspective: '1000px' }} 
    >
      <div 
        className="relative h-72 w-full rounded-lg shadow-lg overflow-hidden transition-all duration-500 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Layer 1: The Book Cover Image */}
        <img 
          src={coverImage} 
          alt={`Cover of ${book.title}`} 
          className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out 
                     group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(37,36,130,0.9)]"
        />

        {/* Layer 2: The Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
        />

        {/* Layer 3: The Content (title, author, and rating) */}
        <div 
          className="absolute inset-0 p-4 flex flex-col justify-end transition-all duration-500 ease-out"
          style={{ transform: 'translateZ(60px)' }}
        >
          {/* Rating - Appears on hover */}
          <div className="flex items-center gap-1 text-accent-hover opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-1">
            <FaStar className="text-yellow-400" />
            <span className="font-bold text-sm text-white">
              {book.average_rating}
            </span>
          </div>
          
          <h3 className="font-bold text-lg text-white truncate transition-colors duration-300" title={book.title}>
            {book.title}
          </h3>
          <p className="text-gray-300 text-sm mt-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            {book.authors}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;