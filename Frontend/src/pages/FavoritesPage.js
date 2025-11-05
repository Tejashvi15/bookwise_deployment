import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useBookApi } from '../hooks/useBookApi';
import BookGrid from '../components/book_recom/BookGrid';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import { FaHeart } from 'react-icons/fa';
import gridBg from '../assets/grid-background.svg';

const FavoritesPage = () => {
  const { user } = useAuth();
  const { getFavoriteBooks } = useBookApi();

  const [favoriteBooksDetails, setFavoriteBooksDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllFavoriteDetails = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const { favorites: favoriteIds } = await getFavoriteBooks();

        if (!favoriteIds || favoriteIds.length === 0) {
          setFavoriteBooksDetails([]);
          setIsLoading(false);
          return;
        }

        const bookDetailPromises = favoriteIds.map((id) =>
          axios.get(`http://localhost:5000/api/recommendations/book/${id}`)
        );

        const responses = await Promise.all(bookDetailPromises);
        const books = responses.map((res) => res.data);
        setFavoriteBooksDetails(books);
      } catch (err) {
        setError(err.message || 'Failed to fetch your favorite books.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllFavoriteDetails();
  }, [user, getFavoriteBooks]);

  return (
    <div className="relative bg-primary min-h-screen text-white">
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-32"
        style={{
          backgroundImage: `url(${gridBg})`,
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="absolute inset-0 bg-radial-gradient-blue" />

        {/* Content */}
        <div className="container mx-auto text-center relative z-10 flex flex-col items-center justify-center">
       
          <div className="inline-flex items-center gap-2 bg-secondary text-sm px-4 py-2 rounded-full mb-6 border border-gray-700 transition-shadow duration-300 hover:shadow-[0_0_15px_#252482]">
            <FaHeart className="text-accent" style={{ color: '#0FC9F5' }} />
            <span>Saved Books Collection</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Your{' '}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Favorite Reads
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl text-lg text-gray-400 mb-10 px-4">
            Welcome back, {user?.name || 'Reader'} — here’s your personal shelf
            of books you’ve marked as favorites. Dive back into your curated
            literary world.
          </p>
        </div>

        {/* Gradient Fade Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-primary to-transparent z-10"></div>
      </section>

      {/* ---------- FAVORITES GRID SECTION ---------- */}
      <section className="bg-primary py-20 relative z-20">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="flex justify-center pt-16">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="text-center text-red-400 text-lg py-16">{error}</div>
          ) : favoriteBooksDetails.length > 0 ? (
            <div className="animate-fadeIn">
              <BookGrid books={favoriteBooksDetails} isLoading={false} />
            </div>
          ) : (
            <div className="text-center text-gray-400 text-lg py-16 px-6">
              <h3 className="text-2xl font-semibold text-white mb-3">
                Your shelf is empty!
              </h3>
              <p>
                Looks like you haven’t added any books to your favorites yet.
                Explore, discover, and save the stories you love.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FavoritesPage;
