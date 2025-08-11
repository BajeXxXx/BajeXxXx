import React from 'react';
import { motion } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const EndingSection = ({ onReplay }) => {
  return (
    <section className="section ending-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="ending-content"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="ending-heart"
          >
            ❤️
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="ending-title"
          >
            Forever Yours ❤️
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="ending-name"
          >
            Bishwash Poudel
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="ending-message"
          >
            <p>
              Thank you for being the most beautiful part of my life.
              <br />
              Every day with you is a gift I cherish.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="floating-hearts"
          >
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="heart"
                animate={{
                  y: [-50, -150],
                  x: [0, Math.random() * 60 - 30],
                  opacity: [0, 1, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 6,
                  delay: i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  left: `${5 + i * 9}%`,
                  fontSize: `${20 + Math.random() * 15}px`,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                {['❤️', '✨', '💖', '💕', '💗', '💝', '💞', '💟', '❣️', '💓'][i % 10]}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="ending-actions"
          >
            <button
              className="replay-button"
              onClick={onReplay}
            >
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="button-text"
              >
                Watch Again
              </motion.span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EndingSection;
