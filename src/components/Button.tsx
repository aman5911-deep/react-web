import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'disabled';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-semibold py-3 px-4 rounded-lg transition-all duration-200 text-lg';

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:text-gray-600 disabled:cursor-not-allowed',
    secondary:
      'bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed',
    danger:
      'text-red-600 hover:text-red-700 font-semibold text-sm hover:underline transition-colors disabled:text-red-300 disabled:cursor-not-allowed',
    disabled: 'bg-gray-400 text-gray-600 cursor-not-allowed',
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${widthStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
