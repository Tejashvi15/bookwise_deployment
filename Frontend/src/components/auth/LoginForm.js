import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.js';

// Firebase Imports
import { auth, provider, signInWithPopup } from '../../firebase';

// Icon Imports
import { FaBookOpen } from 'react-icons/fa';
import { FiMail, FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import Button from '../common/Button.js';

const LoginForm = ({ onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Global context and navigation
 
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  // Email/Password submission handler

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      if (res && res.data.success) {
        toast.success(res.data.message);

        setAuth({
          user: res.data.user,
          token: res.data.token,
        });
        localStorage.setItem('auth', JSON.stringify(res.data));
        navigate('/');
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // Google Sign-In handler

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken();
      const res = await axios.post('http://localhost:5000/api/auth/google-signin', { idToken });

      if (res && res.data.success) {
        toast.success(res.data.message);

        setAuth({
          user: res.data.user,
          token: res.data.token,
        });
        localStorage.setItem('auth', JSON.stringify(res.data));
        navigate('/');
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      toast.error(error.response?.data?.message || 'Could not sign in with Google.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="bg-secondary p-8 rounded-2xl shadow-lg border border-gray-800 text-center animate-glow">

      {/* Header */}

      <div className="flex justify-center mb-4">
        <div className="p-3 bg-primary rounded-full border-2 border-accent">
          <FaBookOpen size={24} className="text-accent" />
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
      <p className="text-gray-400 mb-8">Sign in to your BookWise account</p>

      {/* Email/Password Form */}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent" />
        </div>
        <div className="relative">
          <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent" />
        </div>
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </Button>
      </form>

      {/* Divider */}

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-700"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-secondary px-2 text-gray-500">OR CONTINUE WITH</span>
        </div>
      </div>

      {/* Google Sign-In Button */}

      <button
        onClick={handleGoogleSignIn}
        disabled={googleLoading}
        className="w-full flex items-center justify-center gap-3 bg-primary border border-gray-700 rounded-lg py-3 hover:bg-gray-900 transition-colors duration-300 disabled:opacity-50"
      >
        <FcGoogle size={22} />
        <span className="font-medium text-gray-300">
          {googleLoading ? 'Redirecting...' : 'Continue with Google'}
        </span>
      </button>

      {/* Toggle to Signup */}
      
      <p className="mt-8 text-sm text-gray-400">
        Don't have an account?{' '}
        <button
          onClick={onToggle}
          className="font-semibold hover:underline"
          style={{ color: '#0FC9F5' }}
        >
          Sign up
        </button>
      </p>
    </div>
  );
};

export default LoginForm;