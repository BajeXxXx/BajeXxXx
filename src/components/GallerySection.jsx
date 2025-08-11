import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollArrow from './ScrollArrow';

const GallerySection = ({ onNext }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Updated gallery data with your 15 uploaded images
  const galleryImages = [
    { id: 1, src: '/images/Memory 1.jpeg', },
    { id: 2, src: '/images/Memory 2.jpeg', },
    { id: 3, src: '/images/Memory 3.jpeg', },
    { id: 4, src: '/images/Memory 4.jpeg', },
    { id: 5, src: '/images/Memory 5.jpeg', },
    { id: 6, src: '/images/Memory 6.jpeg', },
    { id: 7, src: '/images/Memory 7.jpeg', },
    { id: 8, src: '/images/Memory 8.jpeg', },
    { id: 9, src: '/images/Memory 9.jpeg', },
    { id: 10, src: '/images/Memory 10.jpeg',},
    { id: 11, src: '/images/Memory 11.jpeg',},
    { id: 12, src: '/images/Memory 12.jpeg',},
    { id: 13, src: '/images/Memory 13.jpeg',},
    { id: 14, src: '/images/Memory 14.jpeg',},
    { id: 15, src: '/images/Memory 15.jpeg',},
  ];

  return (
    <section className="section gallery-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="gallery-content"
        >
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="section-title"
          >
            Our Beautiful Memories
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="gallery-subtitle"
          >
            Every picture tells a story of our love
          </motion.p>

          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
              >
                <div className="gallery-image-wrapper">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="gallery-image"
                    onError={(e) => {
                      e.target.src = '/images/placeholder.jpg';
                    }}
                  />
                  <div className="gallery-overlay">
                    <p className="gallery-caption">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="image-modal"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.caption}
                  className="modal-image"
                />
                <p className="modal-caption">{selectedImage.caption}</p>
                <button
                  className="modal-close"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
      
      <ScrollArrow onClick={onNext} />
    </section>
  );
};

export default GallerySection;
