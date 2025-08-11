import React from 'react';
import { motion } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const MessageSection = ({ onNext }) => {
  const messages = [
    "You mean the world to me.",
    "Every smile of yours brightens my life.",
    "This site is my way of saying 'I love you' in a special way."
  ];

  return (
    <section className="section message-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="message-content"
        >
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="message-title"
          >
            My Heart's Words
          </motion.h2>

          <div className="message-container">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.3 }}
                className="message-item"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.3 + 0.2 }}
                  className="heart-icon"
                >
                  ❤️
                </motion.span>
                <p className="message-text">{message}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="floating-hearts"
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="heart"
                animate={{
                  y: [-20, -100],
                  x: [0, Math.random() * 40 - 20],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  left: `${10 + i * 10}%`,
                  fontSize: `${15 + Math.random() * 10}px`
                }}
              >
                {['❤️', '✨', '💖', '💕', '💗'][i % 5]}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      <ScrollArrow onClick={onNext} />
    </section>
  );
};

export default MessageSection;
