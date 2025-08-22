import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {() => void} [props.onClick]
 * @param {'primary' | 'secondary'} [props.variant='primary']
 * @param {string} [props.className]
 * @param {React.ElementType} [props.as='button']
 * @param {string} [props.type='button']
 */
function Button({ children, onClick, variant = 'primary', className = '', as: Component = 'button', ...props }) {
  const baseClasses = 'inline-flex items-center justify-center px-6 py-3 font-bold text-lg rounded-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-opacity-50 transform';

  const variantClasses = {
    primary: 'bg-brand-primary text-white hover:bg-brand-primary-dark focus:ring-brand-primary',
    secondary: 'bg-transparent border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white focus:ring-brand-primary',
  };

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Component
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}

export default Button;