import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const VideoSection = ({ onNext }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const videoRef = useRef(null);

  useEffect(() => {
    if (isInView && videoRef.current) {
      videoRef.current.play();
    }
  }, [isInView]);

  return (
    <section className="section video-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="video-container"
        >
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="section-title"
          >
            A Special Message For You 
          </motion.h2>
          part 1

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="video-wrapper"
          >
            <div className="video-frame">
              <video
                ref={videoRef}
                className="video-player"
                controls
                muted
                loop
                playsInline
              >
                <source src="/videos/part 1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="video-glow"></div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="video-caption"
          >
          </motion.p>
        </motion.div>
      </div>
      

       <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="video-container"
        >
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="section-title"
          >
          </motion.h2>
          part 2

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="video-wrapper"
          >
            <div className="video-frame">
              <video
                ref={videoRef}
                className="video-player"
                controls
                muted
                loop
                playsInline
              >
                <source src="/videos/part 2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="video-glow"></div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="video-caption"
          >
          </motion.p>
        </motion.div>
      </div>
      <ScrollArrow onClick={onNext} />
    </section>
  );
};

export default VideoSection;
