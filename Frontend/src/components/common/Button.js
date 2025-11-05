import React from 'react';

const Button = ({ children, onClick, type = 'button', fullWidth = false, disabled = false }) => {
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}

      className={`bg-[#480FF5] hover:bg-[#3a0cc4] text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${widthClass}`}
    >
      {children}
    </button>
  );
};

export default Button;