// src/pages/Gallery.jsx
import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  { id: 1, src: '/images/gallery-1.svg', alt: 'Seblak komplit dengan topping melimpah' },
  { id: 2, src: '/images/gallery-2.svg', alt: 'Close up seblak ceker pedas' },
  { id: 3, src: '/images/gallery-3.svg', alt: 'Suasana Warung Seblak Vera' },
  { id: 4, src: '/images/gallery-4.svg', alt: 'Seblak seafood dengan kuah merah menggoda' },
  { id: 5, src: '/images/gallery-5.svg', alt: 'Proses memasak seblak di dapur' },
  { id: 6, src: '/images/gallery-6.svg', alt: 'Pelanggan menikmati seblak' },
  { id: 7, src: '/images/gallery-7.svg', alt: 'Varian topping seblak yang tersedia' },
  { id: 8, src: '/images/gallery-8.svg', alt: 'Seblak original klasik' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  },
};

function Gallery() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-text mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Galeri Rasa
          </motion.h1>
          <motion.p 
            className="text-lg text-brand-text-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Lihat lebih dekat kelezatan yang kami tawarkan dan momen-momen di warung kami.
          </motion.p>
        </div>

        {/* Image Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-end p-4">
                <p className="text-white text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {image.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Gallery;