import React from 'react';

const Card = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`card bg-blue/95 backdrop-blur-md transition-transform duration-300 shadow-lg hover:shadow-indigo-500/30 rounded-3xl p-6 sm:p-8 hover:scale-105 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
