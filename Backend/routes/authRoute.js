/**
 * backend/routes/authRoutes.js
 * CORRECTED: Replaced all instances of the undefined 'isLoggedIn' variable
 * with the correctly imported 'requireSignIn' middleware.
 */

import express from "express";
import { 
    registerController, 
    loginController, 
    forgotPasswordController, 
    googleSignInController, 
    addFavoriteBook, 
    removeFavoriteBook, 
    getFavoriteBooks 
} from "../controllers/authController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ================= REGISTER ROUTE =================
router.post("/register", registerController);

// ================= LOGIN ROUTE =================
router.post("/login", loginController);

// ================= GOOGLE SIGN-IN ROUTE =================
router.post('/google-signin', googleSignInController);

// ================= FORGOT PASSWORD ROUTE =================
router.post("/forgot-password", forgotPasswordController);

// ================= FAVORITES ROUTES =================

// Add to favorites
router.post('/favorites', requireSignIn, addFavoriteBook);

// Remove from favorites
router.delete('/favorites/:bookId', requireSignIn, removeFavoriteBook);

// Get all favorites
router.get('/favorites', requireSignIn, getFavoriteBooks);

export default router;