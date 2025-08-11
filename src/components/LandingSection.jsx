import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const LandingSection = ({ onNext }) => {
  const [text, setText] = useState('');
  const fullText = "Hey Love ❤️ I made something for you...";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section landing-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="landing-content"
        >
          <motion.h1
            className="landing-title"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {text}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="cursor"
            >
              |
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="landing-subtitle"
          >
            Welcome to our special place on the internet
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="floating-hearts"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="heart"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: -100, opacity: [0, 1, 0] }}
                transition={{
                  duration: 4,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  left: `${20 + i * 15}%`,
                  fontSize: `${20 + i * 5}px`
                }}
              >
                ❤️
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      <ScrollArrow onClick={onNext} />
    </section>
  );
};

export default LandingSection;
