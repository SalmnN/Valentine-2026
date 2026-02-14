import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { url: '/aset/fist_chat.jpeg', caption: 'Our First Chat After 3 Years 💬' },
  { url: '/aset/first_laugh.mp4', caption: 'Our first walk 😂' },
  { url: '/aset/first_photobox.jpeg', caption: 'Our first photobox 📸' },
];

const PhotoGallery = ({ onNext }) => {
  return (
    <div className="w-full max-w-4xl text-center">
      <h2 className="text-3xl font-dancing text-rose-500 mb-6 drop-shadow-sm">
        Our Beautiful Memories 💞
      </h2>
      
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 p-4 scrollbar-hide">
        {images.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="snap-center shrink-0 w-64 bg-white p-4 rounded-2xl shadow-lg border border-rose-100"
          >
            <div className="w-full h-48 bg-rose-50 rounded-lg overflow-hidden mb-3 flex items-center justify-center">
              {img.url.endsWith('.mp4') ? (
                <video 
                  src={img.url} 
                  controls 
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover" 
                />
              )}
            </div>
            <p className="text-sm font-poppins text-gray-600 font-medium">
              {img.caption}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="btn mt-8"
      >
        Why I Love You ❤️
      </motion.button>
    </div>
  );
};

export default PhotoGallery;
