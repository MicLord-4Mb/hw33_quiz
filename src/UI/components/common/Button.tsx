import React, { type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

const BASE_STYLES = "inline-flex items-center justify-center font-bold px-8 py-4 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const VARIANTS_STYLES = {
  primary: "bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container shadow-card hover:shadow-card-active active:shadow-card-pressed focus:ring-primary",
  secondary: "bg-transparent border-2 border-primary text-primary hover:bg-surface-container-low focus:ring-primary"
};

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  return (
    <button 
      className={`${BASE_STYLES} ${VARIANTS_STYLES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
