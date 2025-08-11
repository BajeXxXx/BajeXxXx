import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
  return (
    <div className="floating-hearts">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="heart"
          animate={{
            y: [100, -100],
            x: [0, Math.random() * 100 - 50],
            opacity: [0, 0.7, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${15 + Math.random() * 15}px`,
            animationDelay: `${Math.random() * 5}s`
          }}
        >
          {['❤️', '✨', '💖', '💕', '💗'][Math.floor(Math.random() * 5)]}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
