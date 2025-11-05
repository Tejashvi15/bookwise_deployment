import React, { useState, useEffect, useContext, createContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: '',
    favorites: [], 
  });

  axios.defaults.headers.common['Authorization'] = auth?.token;

  const fetchUserFavorites = async (userToken) => {
    if (!userToken) {
    
        setAuth(prev => ({ ...prev, favorites: [] }));
        return;
    }
    try {
      const { data } = await axios.get('http://localhost:5000/api/auth/favorites', {
        headers: { Authorization: `Bearer ${userToken}` }
      });
      if (data.success) {
        
        setAuth(prev => ({ ...prev, favorites: data.favorites || [] }));
      }
    } catch (error) {
      console.error("Failed to fetch favorites:", error);
      setAuth(prev => ({ ...prev, favorites: [] }));
    }
  };

  useEffect(() => {
    const data = localStorage.getItem('auth');
    if (data) {
      const parsedData = JSON.parse(data);
      setAuth(prev => ({
        ...prev,
        user: parsedData.user,
        token: parsedData.token,
      }));
      fetchUserFavorites(parsedData.token);
    }
  }, []); 

  return (
    <AuthContext.Provider value={{ 
      user: auth.user, 
      token: auth.token, 
      favorites: auth.favorites,
      setAuth,                 
      fetchUserFavorites,   
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const updateFavorites = (newFavoritesList) => {
        context.setAuth(prev => ({ ...prev, favorites: newFavoritesList }));
    };

    return {
        ...context,
        updateFavorites,
    };
};