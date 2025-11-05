import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm.js';
import SignupForm from '../components/auth/SignupForm.js';
import gridBg from '../assets/grid-background.svg';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-primary"
      style={{ backgroundImage: `url(${gridBg})` }}
    >
      <div className="absolute inset-0 bg-primary opacity-90"></div>
      <div className="relative z-10 w-full max-w-md">
        {isLogin ? (
          <LoginForm onToggle={toggleForm} />
        ) : (
          <SignupForm onToggle={toggleForm} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;