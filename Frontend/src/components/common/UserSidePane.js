import React, { useEffect, useRef, useState } from 'react';
import { LogOut, X, LogIn } from 'lucide-react';

const AvatarImage = ({ user, imageState }) => {
    const [imageError, setImageError] = imageState;
    const getUserName = () => user?.name || user?.displayName || 'User';
    const getInitial = () => getUserName()?.[0].toUpperCase() || 'U';
    const photoUrl = user?.picture || user?.avatar || user?.photoURL;

    return photoUrl && !imageError ? (
        <img
            src={photoUrl}
            alt={getUserName()}
            className="h-full w-full rounded-full object-cover"
            onError={() => setImageError(true)}
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
        />
    ) : (
        <span className="text-[#0FC9F5]">{getInitial()}</span>
    );
};

export const UserSidePaneAvatar = ({ user, onClick }) => {
    const [imageError, setImageError] = useState(false);
    return (
        <button
          onClick={onClick}
          className="h-10 w-10 rounded-full cursor-pointer border-2 border-[#0FC9F5] bg-secondary flex items-center justify-center text-lg font-bold hover:scale-105 transition-transform focus:outline-none"
        >
          <AvatarImage user={user} imageState={[imageError, setImageError]} />
        </button>
    );
};

const UserSidePane = ({ isOpen, onClose, user, onLogout, onSignInClick, children }) => {
  const drawerRef = useRef();
  const [imageError, setImageError] = useState(false);
  const getUserName = () => user?.name || user?.displayName || 'User';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-40">
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 w-80 h-screen bg-primary/90 backdrop-blur-md text-white shadow-2xl border-l border-gray-800 z-50 flex flex-col p-6 animate-slide-in"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>

        {user ? (
          <div className="flex flex-col items-center mt-8">
            <div className="w-24 h-24 rounded-full border-4 border-[#0FC9F5] bg-secondary flex items-center justify-center text-4xl font-bold shadow-lg">
              <AvatarImage user={user} imageState={[imageError, setImageError]} />
            </div>
            <h2 className="text-2xl font-semibold mt-6 text-center break-words text-[#0FC9F5]">{getUserName()}</h2>
            <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
          </div>
        ) : (
          <div className="text-center mt-16">
            <h2 className="text-2xl font-semibold text-white">Welcome, Guest!</h2>
            <p className="text-gray-400 text-sm mt-2">Sign in for a better experience.</p>
          </div>
        )}

        {children}
        <div className="flex-grow" />
        
        <div className="w-full">
            {!user ? (
                <button onClick={onSignInClick} className="w-full py-3 bg-accent text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors">
                    <LogIn size={18} />
                    Sign In
                </button>
            ) : (
                <button onClick={() => { onClose(); onLogout?.(); }} className="w-full py-3 bg-accent text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors">
                    <LogOut size={18} />
                    Log Out
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default UserSidePane;