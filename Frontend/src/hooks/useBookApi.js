import { useState, useEffect, useCallback } from 'react';
import useDebounce from './useDebounce';
import { useAuth } from '../context/AuthContext';

const API_BASE_URL = 'http://localhost:5000/api';

export function useBookApi() {
  const { token } = useAuth(); 
  const [books, setBooks] = useState([]);
  const [homeBooks, setHomeBooks] = useState([]);
  const [bookDetails, setBookDetails] = useState(null);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const makeRequest = useCallback(async (endpoint, method = 'GET', body = null, authToken = null) => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

      const options = { method, headers };
      if (body) options.body = JSON.stringify(body);

      const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || `API Error: ${response.status}`);
      }

      return responseData;
    } catch (err) {
      throw err;
    }
  }, []);

  // Book list fetching
  const fetchBookList = useCallback(async (genreOverride = null, limit = 15) => {
    setIsLoading(true);
    setError(null);
    try {
      let endpoint = `/recommendations/trending?limit=${limit}`;
      const genreToUse = genreOverride !== null ? genreOverride : selectedGenre;

      if (debouncedSearchQuery) {
        endpoint = `/recommendations/search?query=${encodeURIComponent(debouncedSearchQuery)}&limit=${limit}`;
      } else if (genreToUse) {
        endpoint = `/recommendations/recommend-by-genres?genres=${encodeURIComponent(genreToUse.toLowerCase())}&limit=${limit}`;
      }

      const data = await makeRequest(endpoint);
      const booksData = Array.isArray(data) ? data : (data && Array.isArray(data.books)) ? data.books : [];

      if (genreOverride !== null) {
        setHomeBooks(booksData);
      } else {
        setBooks(booksData);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearchQuery, selectedGenre, makeRequest]);

  const fetchBookById = useCallback(async (bookId) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await makeRequest(`/recommendations/book/${bookId}`);
      setBookDetails(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [makeRequest]);

  const fetchGenres = useCallback(async () => {
    try {
      const data = await makeRequest('/recommendations/genres');
      setGenres(data?.genres || []);
    } catch (err) {
      console.error('Failed to fetch genres:', err);
    }
  }, [makeRequest]);

  const fetchTopRatedBooks = useCallback(async (limit = 10) => {
    try {
      const data = await makeRequest(`/recommendations/top-books?limit=${limit}`);
      const booksData = Array.isArray(data) ? data : (data && Array.isArray(data.books)) ? data.books : [];
      setHomeBooks(booksData);
    } catch (err) {
      setError(err.message);
    }
  }, [makeRequest]);

  // User interactions
  const submitUserInteraction = useCallback(async (interactionData) => {
    const payload = {
      user_id: interactionData.userId,
      book_title: interactionData.bookTitle,
      interaction_type: interactionData.interactionType,
      rating: interactionData.rating,
    };
    return await makeRequest('/recommendations/user/interact', 'POST', payload);
  }, [makeRequest]);

  // Favorites 
  const addFavoriteBook = useCallback(async (bookId) => {
    if (!token) throw new Error('You must be logged in.');
    return await makeRequest('/auth/favorites', 'POST', { book_id: bookId }, token);
  }, [makeRequest, token]);

  const removeFavoriteBook = useCallback(async (bookId) => {
    if (!token) throw new Error('You must be logged in.');
    return await makeRequest(`/auth/favorites/${bookId}`, 'DELETE', null, token);
  }, [makeRequest, token]);

  const getFavoriteBooks = useCallback(async () => {
    if (!token) return { favorites: [] };
    return await makeRequest('/auth/favorites', 'GET', null, token);
  }, [makeRequest, token]);

  // On mount
  useEffect(() => {
    fetchGenres();
  }, [fetchGenres]);

  return {
    books,
    homeBooks,
    bookDetails,
    genres,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    fetchBookById,
    fetchTopRatedBooks,
    fetchBookList,
    submitUserInteraction,
    addFavoriteBook,
    removeFavoriteBook,
    getFavoriteBooks,
  };
}
