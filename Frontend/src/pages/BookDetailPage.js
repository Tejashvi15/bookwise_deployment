import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

// Custom Hooks
import { useBookApi } from '../hooks/useBookApi';
import { useAuth } from '../context/AuthContext';

// Components
import LoadingSpinner from '../components/layout/LoadingSpinner';
import BookGrid from '../components/book_recom/BookGrid';

// Icons & Animation
import {
  FaStar,
  FaCalendarAlt,
  FaRobot,
  FaHeart,
  FaRegHeart,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const BookDetailPage = () => {
  const { bookId } = useParams();

  // Local State
  const [aiSummary, setAiSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  // Hooks for API and Auth
  const { user, favorites = [], updateFavorites } = useAuth(); 
  const {
    bookDetails: book,
    isLoading,
    error,
    fetchBookById,
    fetchTopRatedBooks,
    homeBooks,
    addFavoriteBook,
    removeFavoriteBook,
  } = useBookApi();

  // Derived state
  const isFavorite = useMemo(() => {
    if (!Array.isArray(favorites)) return false;
    if (!book?.book_id) return false;
    return favorites.includes(book.book_id);
  }, [favorites, book]);

  // Fetch Book Data
  useEffect(() => {
    if (bookId) {
      window.scrollTo(0, 0);
      fetchBookById(bookId);
    }
  }, [bookId, fetchBookById]);

  // Fetch Top Rated Books (for BookGrid)
  useEffect(() => {
    fetchTopRatedBooks(5);
  }, [fetchTopRatedBooks]);

  // Generate AI Summary
  useEffect(() => {
    const generateAISummary = async () => {
      if (!book?.title || !book?.authors) return;
      setSummaryLoading(true);
      setAiSummary('');
      try {
        const { data } = await axios.post(
          'http://localhost:5000/api/ai-sum/generate-summary',
          { title: book.title, author: book.authors }
        );
        setAiSummary(data.summary || '');
      } catch (err) {
        console.error('AI Summary Error:', err);
      } finally {
        setSummaryLoading(false);
      }
    };

    if (book) generateAISummary();
  }, [book]);

  // Handle Favorite Click
  const handleFavoriteClick = async () => {
    if (!user) {
      toast.error('Please log in to manage your favorites.');
      return;
    }

    if (book?.book_id === undefined) {
      toast.error('Book ID missing — cannot add to favorites.');
      return;
    }

    setFavLoading(true);
    const originalFavorites = Array.isArray(favorites) ? [...favorites] : [];

    const newFavorites = isFavorite
      ? (Array.isArray(favorites) ? favorites.filter((id) => id !== book.book_id) : [])
      : [...(Array.isArray(favorites) ? favorites : []), book.book_id];
    updateFavorites(newFavorites);

    try {
      if (isFavorite) {
        await removeFavoriteBook(book.book_id);
        toast.success('Removed from favorites!');
      } else {
        await addFavoriteBook(book.book_id);
        toast.success('Added to favorites!');
      }
    } catch (err) {
    
      updateFavorites(originalFavorites);
      toast.error(err.message || 'Could not update favorites.');
    } finally {
      setFavLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="text-center text-red-400 py-10">
        {error || 'Something went wrong.'}
      </div>
    );
  if (!book)
    return (
      <div className="text-center text-gray-400 py-10">Book not found.</div>
    );

  return (
    <div className="bg-primary min-h-screen text-white">
      <div className="container mx-auto p-4 md:p-8">
        {/* HERO */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12 mb-12">
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center blur-3xl opacity-30 -z-10"
            style={{ backgroundImage: `url(${book.image_url})` }}
          />
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-1 flex justify-center"
            >
              <img
                src={book.image_url}
                alt={book.title}
                className="w-64 h-auto rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.4)] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="md:col-span-2 text-center md:text-left"
            >
              <h1 className="text-4xl lg:text-5xl font-extrabold mb-2">
                {book.title}
              </h1>

              <p className="text-xl text-gray-400 mb-6">
                by{' '}
                {Array.isArray(book.authors)
                  ? book.authors.join(', ')
                  : book.authors}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  <span className="font-semibold text-lg">
                    {book.average_rating || 'N/A'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt />
                  <span className="font-semibold text-lg">
                    {Math.floor(book.publication_year) || 'N/A'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={handleFavoriteClick}
                  disabled={favLoading}
                  className={`flex items-center justify-center gap-2 w-full sm:w-auto font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isFavorite
                      ? 'bg-pink-600 hover:bg-pink-700 text-white'
                      : 'bg-gradient-to-r from-gradient-start to-gradient-end text-white'
                  }`}
                >
                  {isFavorite ? <FaHeart /> : <FaRegHeart />}
                  {favLoading
                    ? 'Updating...'
                    : isFavorite
                    ? 'In Favorites'
                    : 'Add to Favorites'}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* AI SUMMARY */}
        <div className="bg-secondary p-8 rounded-lg border border-gray-800 mt-12">
          <div className="flex items-center gap-3 mb-4">
            <FaRobot className="text-accent text-2xl" style={{ color: '#0FC9F5' }} />
            <h3 className="text-2xl font-bold">AI Summary</h3>
          </div>

          {summaryLoading ? (
            <div className="flex flex-col items-center justify-center py-8 text-gray-400 animate-pulse">
              <FaRobot className="text-3xl mb-3 text-accent" style={{ color: '#0FC9F5' }} />
              <p>Generating AI summary...</p>
            </div>
          ) : (
            <p className="text-gray-300 leading-relaxed text-justify whitespace-pre-wrap">
              {aiSummary || book.description || 'No summary available for this book.'}
            </p>
          )}
        </div>

        {/* TOP RATED BOOKS */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold mb-6 border-l-4 border-gradient-end pl-3">
            Top Rated Books
          </h3>
          <BookGrid books={homeBooks} isLoading={isLoading} />
        </motion.div>
      </div>
    </div>
  );
};

export default BookDetailPage;
