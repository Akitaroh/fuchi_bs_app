import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}

const variants = {
  primary:
    'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl',
  secondary:
    'bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600',
  ghost:
    'bg-transparent hover:bg-gray-100 text-gray-600',
};

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  type = 'button',
  className = '',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-xl font-semibold text-base transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
