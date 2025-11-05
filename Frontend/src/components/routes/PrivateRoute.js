import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../layout/LoadingSpinner'; 

const PrivateRoute = ({ children }) => {
  const { user, token } = useAuth();
  const location = useLocation();

// Simulate loading state while checking authentication
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 250); 
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (user && token) {
    // If user and token exist, render the component they are trying to access.
    return children;
  }
  
  return <Navigate to="/auth" state={{ from: location }} replace />;
};

export default PrivateRoute;