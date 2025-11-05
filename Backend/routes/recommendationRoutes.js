import express from 'express';
const router = express.Router();

import {
  getGenres,
  searchBooks,
  getTopBooks,
  getTrendingBooks,
  getStats,
  getRecommendationsByTitle,
  getRecommendationsByAuthor,
  getRecommendationsByGenres,
  getBookDetails,
  trackInteraction,
  getUserHistory,
} from '../controllers/recommendationController.js';


// --- Basic Info & List Routes ---

router.get('/genres', getGenres);
router.get('/search', searchBooks);
router.get('/top-books', getTopBooks);
router.get('/trending', getTrendingBooks);
router.get('/stats', getStats);


// --- Recommendation Routes ---

router.get('/recommend-by-title', getRecommendationsByTitle);
router.get('/recommend-by-author', getRecommendationsByAuthor);
router.get('/recommend-by-genres', getRecommendationsByGenres);


// --- User & Book Specific Routes ---

router.get('/book/:book_id', getBookDetails);
router.post('/user/interact', trackInteraction);
router.get('/user/:user_id/history', getUserHistory);


export default router;