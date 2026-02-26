import React from 'react';

interface TabButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      type="button" 
      className={`flex-1 py-4 text-center transition-all duration-300 font-medium text-sm md:text-base
        ${isActive 
          ? 'border-b-4 border-teal-500 text-teal-600' 
          : 'text-gray-400 hover:text-gray-600 border-b-4 border-transparent'
        }`}
    >
      {label}
    </button>
  );
};