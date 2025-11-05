import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import { Toaster } from 'react-hot-toast';

// Layouts and Routes
import MainLayout from './components/layout/MainLayout.js';
import PrivateRoute from './components/routes/PrivateRoute.js'; 

// Pages
import Home from './pages/Home.js';
import AISummary from './pages/AISummary.js';
import AuthPage from './pages/AuthPage.js';
import BrowsePage from './pages/BrowsePage.js';
import BookDetailPage from './pages/BookDetailPage.js';
import FeedbackPage from './pages/FeedbackPage.js';
import FavoritesPage from './pages/FavoritesPage.js'; 

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-center" reverseOrder={false} />

        <Routes>
          {/* Routest */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/ai-summary" element={<AISummary />} />
            <Route path="/book/:bookId" element={<BookDetailPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            
            {/* 3.protected favorites route */}
            <Route 
              path="/favorites" 
              element={
                <PrivateRoute>
                  <FavoritesPage />
                </PrivateRoute>
              } 
            />
          </Route>

          {/* Standalone route without the MainLayout */}
          <Route path="/auth" element={<AuthPage />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;