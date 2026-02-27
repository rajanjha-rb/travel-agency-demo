import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', ...props }) => {
    return (
        <motion.div
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className={`bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
