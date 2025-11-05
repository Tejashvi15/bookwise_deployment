import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaBookOpen } from 'react-icons/fa';
import { FiUser, FiMail, FiLock, FiPhone, FiHelpCircle } from 'react-icons/fi';
import Button from '../common/Button.js';

const SignupForm = ({ onToggle }) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [answer, setAnswer] = useState('');


  const [loading, setLoading] = useState(false);

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
        phone,
        answer,
      });

      if (res && res.data.success) {
        toast.success(res.data.message);
        onToggle();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary p-8 rounded-2xl shadow-lg border border-gray-800 text-center animate-glow">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-primary rounded-full border-2 border-accent">
          <FaBookOpen size={24} className="text-accent" />
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">Create Account</h2>
      <p className="text-gray-400 mb-8">Get started with your reading journey</p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name Input */}

        <div className="relative">
          <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Email Input */}

        <div className="relative">
          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Password Input */}

        <div className="relative">
          <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
            className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Phone Input */}

        <div className="relative">
          <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
            className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Security Answer Input */}
        
        <div className="relative">
          <FiHelpCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your favorite book (for password reset)"
            required
            className="w-full bg-primary border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <Button type="submit" fullWidth disabled={loading}>
          {loading ? 'Signing Up...' : 'Sign Up'}
        </Button>
      </form>

      <p className="mt-8 text-sm text-gray-400">
        Already have an account?{' '}
        <button
        onClick={onToggle}
        className="font-semibold hover:underline"
        style={{ color: '#0FC9F5' }}
      >
        Sign in
      </button>
      </p>
    </div>
  );
};

export default SignupForm;