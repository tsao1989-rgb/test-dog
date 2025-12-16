import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-medium tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-muted-gold text-white hover:bg-[#b08d4b] hover:shadow-lg active:transform active:scale-95",
    secondary: "bg-forest-green text-white hover:bg-forest-light shadow-md",
    outline: "border border-current text-text hover:text-muted-gold hover:border-muted-gold bg-transparent",
    text: "bg-transparent text-text hover:text-muted-gold underline-offset-4 hover:underline p-0",
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4",
  };

  // Override size for text variant to avoid padding issues
  const sizeStyles = variant === 'text' ? '' : sizes[size];

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizeStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};