import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.js';
import UserSidePane, { UserSidePaneAvatar } from '../common/UserSidePane.js';
import SearchInput from './SearchInput.js';
import { FiLogIn, FiHeart } from 'react-icons/fi';
import { FaBookOpen } from 'react-icons/fa';
import { Menu } from 'lucide-react';

const Header = () => {
  const { user, setAuth } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    setAuth({ user: null, token: '' });
    localStorage.removeItem('auth');
    toast.success('Logged out successfully!');
    navigate('/');
  };

  const handleSignInClick = () => {
    setDrawerOpen(false);
    navigate('/auth');
  };

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'text-white bg-gradient-to-r from-gradient-start to-gradient-end shadow-[0_0_12px_rgba(23,22,92,0.6)]'
        : 'text-gray-300 hover:text-white hover:shadow-[0_0_10px_rgba(23,22,92,0.6)] hover:bg-gradient-to-r hover:from-gradient-start hover:to-gradient-end'
    }`;
  
  const mobileNavLinkClass = ({ isActive }) =>
    `text-lg font-medium p-3 rounded-lg transition-colors ${
        isActive ? 'bg-secondary text-white' : 'text-gray-400 hover:bg-secondary/50 hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-primary/80 backdrop-blur-sm border-b border-gray-800">
        <nav className="container mx-auto flex items-center justify-between px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2">
            <FaBookOpen className="text-accent text-3xl" />
            <span className="text-2xl font-bold bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">BookWise</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/browse" className={navLinkClass}>Browse</NavLink>
            <NavLink to="/ai-summary" className={navLinkClass}>AI Summary</NavLink>
            <NavLink to="/feedback" className={navLinkClass}>Feedback</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block"><SearchInput /></div>
            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <NavLink to="/favorites" className="text-gray-300 hover:text-white transition-colors"><FiHeart size={22} /></NavLink>
                <UserSidePaneAvatar user={user} onClick={() => setDrawerOpen(true)} />
              </div>
            ) : (
              <div className="hidden md:block relative group transition-shadow duration-300 rounded-full hover:shadow-[0_0_15px_rgba(23,22,92,0.8)]">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-gradient-start to-gradient-end rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient"></div>
                <button onClick={() => navigate('/auth')} className="relative flex items-center gap-2 bg-primary px-4 py-2 rounded-full text-sm font-semibold">
                  <FiLogIn /> Sign In
                </button>
              </div>
            )}
            <div className="md:hidden">
              <button onClick={() => setDrawerOpen(true)} className="text-gray-300 hover:text-white"><Menu size={28} /></button>
            </div>
          </div>
        </nav>
      </header>
      
      <UserSidePane isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} user={user} onLogout={handleLogout} onSignInClick={handleSignInClick}>
        <div className="w-full border-t border-gray-700 my-6" />
        <nav className="flex flex-col gap-2 w-full">
            <NavLink to="/browse" className={mobileNavLinkClass} onClick={() => setDrawerOpen(false)}>Browse</NavLink>
            <NavLink to="/ai-summary" className={mobileNavLinkClass} onClick={() => setDrawerOpen(false)}>AI Summary</NavLink>
            <NavLink to="/feedback" className={mobileNavLinkClass} onClick={() => setDrawerOpen(false)}>Feedback</NavLink>
            {user && <NavLink to="/favorites" className={mobileNavLinkClass} onClick={() => setDrawerOpen(false)}>Favorites</NavLink>}
        </nav>
        <div className="mt-6 w-full sm:hidden"><SearchInput /></div>
      </UserSidePane>
    </>
  );
};

export default Header;