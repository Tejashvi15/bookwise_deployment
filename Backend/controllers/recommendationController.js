import axios from 'axios';

// API client setup
const API = axios.create({ baseURL: process.env.PYTHON_API_URL });

//error handler
const handleProxyError = (res, error, context) => {
  console.error(`Error proxying ${context}:`, error.message);
  const status = error.response ? error.response.status : 500;
  const message = error.response ? error.response.data : 'Proxy request failed.';
  res.status(status).json({ message });
};


// GENRE & LIST CONTROLLERS

/**
 * @desc    Get all available genres
 * @route   GET /api/recommendations/genres
 * @access  Public
 */
export const getGenres = async (req, res) => {
  try {
    const { data } = await API.get('/genres');
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /genres');
  }
};

/**
 * @desc    Search for books by title or author
 * @route   GET /api/recommendations/search
 * @access  Public
 */
export const searchBooks = async (req, res) => {
  try {
    const { data } = await API.get('/search', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /search');
  }
};

/**
 * @desc    Get top-rated books
 * @route   GET /api/recommendations/top-books
 * @access  Public
 */
export const getTopBooks = async (req, res) => {
  try {
    const { data } = await API.get('/top-books', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /top-books');
  }
};

/**
 * @desc    Get trending books
 * @route   GET /api/recommendations/trending
 * @access  Public
 */
export const getTrendingBooks = async (req, res) => {
  try {
    const { data } = await API.get('/trending', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /trending');
  }
};

/**
 * @desc    Get system statistics
 * @route   GET /api/recommendations/stats
 * @access  Public
 */
export const getStats = async (req, res) => {
  try {
    const { data } = await API.get('/stats');
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /stats');
  }
};


// RECOMMENDATION CONTROLLERS

/**
 * @desc    Get recommendations based on a book title
 * @route   GET /api/recommendations/recommend-by-title
 * @access  Public
 */
export const getRecommendationsByTitle = async (req, res) => {
  try {
    const { data } = await API.get('/recommend-by-title', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /recommend-by-title');
  }
};

/**
 * @desc    Get recommendations based on an author
 * @route   GET /api/recommendations/recommend-by-author
 * @access  Public
 */
export const getRecommendationsByAuthor = async (req, res) => {
  try {
    const { data } = await API.get('/recommend-by-author', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /recommend-by-author');
  }
};

/**
 * @desc    Get recommendations based on one or more genres
 * @route   GET /api/recommendations/recommend-by-genres
 * @access  Public
 */
export const getRecommendationsByGenres = async (req, res) => {
  try {
    const { data } = await API.get('/recommend-by-genres', { params: req.query });
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /recommend-by-genres');
  }
};


// BOOK & USER CONTROLLERS

/**
 * @desc    Get detailed information for a single book
 * @route   GET /api/recommendations/book/:book_id
 * @access  Public
 */
export const getBookDetails = async (req, res) => {
  try {
    const { book_id } = req.params;
    const { data } = await API.get(`/book/${book_id}`);
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /book/:book_id');
  }
};

/**
 * @desc    Track a user interaction (view, favorite, rate)
 * @route   POST /api/recommendations/user/interact
 * @access  Public
 */
export const trackInteraction = async (req, res) => {
  try {
    const { data } = await API.post('/user/interact', req.body);
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'POST /user/interact');
  }
};

/**
 * @desc    Get a specific user's interaction history
 * @route   GET /api/recommendations/user/:user_id/history
 * @access  Public
 */
export const getUserHistory = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { data } = await API.get(`/user/${user_id}/history`);
    res.status(200).json(data);
  } catch (error) {
    handleProxyError(res, error, 'GET /user/:user_id/history');
  }
};