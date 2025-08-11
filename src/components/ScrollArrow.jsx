import React from 'react';
import { motion } from 'framer-motion';

const ScrollArrow = ({ onClick }) => {
  return (
    <motion.div
      className="scroll-arrow"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        ⬇️
      </motion.div>
    </motion.div>
  );
};

export default ScrollArrow;
