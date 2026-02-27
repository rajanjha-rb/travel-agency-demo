import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold font-body tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-light focus:ring-primary shadow-lg hover:shadow-premium',
        secondary: 'bg-accent text-white hover:bg-orange-800 focus:ring-accent shadow-lg hover:shadow-premium',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
        ghost: 'text-primary hover:bg-slate-100',
        white: 'bg-white text-primary hover:bg-gray-50 shadow-lg hover:shadow-premium'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
