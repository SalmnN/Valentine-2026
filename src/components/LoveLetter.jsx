import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoveLetter = ({ onNext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isIndonesian, setIsIndonesian] = useState(false);
  
  const fullText = {
    en: "Since the day we met, even three years later, I still feel the same way about you. You're still the reason I've survived and fought this far. Everything still feels warm, comfortable, and joyful. Thank you for being my favorite person. Happy Valentine’s Day ❤️",
    id: "Sejak hari kita bertemu, bahkan tiga tahun kemudian, perasaanku padamu masih sama. Kamu masih jadi alasanku bertahan dan berjuang sejauh ini. Segalanya masih terasa hangat, nyaman, dan membahagiakan. Terima kasih sudah jadi orang favoritku. Selamat Hari Valentine ❤️"
  };

  // const currentFullText = fullText[isIndonesian ? 'id' : 'en'];

  const handleOpen = () => {
    setIsOpen(true);
    let i = 0;
    const interval = setInterval(() => {
      // Use the current language version for typing
      // Note: If language changes during typing, this closure captures the initial state.
      // But since we only show language toggle AFTER typing is done, it's fine.
      setTypedText(fullText.en.slice(0, i + 1));
      i++;
      if (i === fullText.en.length) {
        clearInterval(interval);
      }
    }, 50);
  };

  const toggleLanguage = () => {
    const newLang = !isIndonesian;
    setIsIndonesian(newLang);
    setTypedText(fullText[newLang ? 'id' : 'en']);
  };

  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={handleOpen}
            className="w-40 h-28 bg-rose-400 relative flex items-center justify-center rounded-lg shadow-xl cursor-pointer"
          >
            <div className="absolute top-0 w-0 h-0 border-l-[80px] border-l-transparent border-r-[80px] border-r-transparent border-t-[60px] border-t-rose-300 transform origin-top" />
            <span className="text-4xl z-10">❤️</span>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white p-8 rounded-lg shadow-2xl max-w-lg w-full text-center"
          >
            <h2 className="text-2xl font-dancing text-rose-500 mb-4">
              A Letter For You 💌
            </h2>

            <p className="font-dancing text-xl text-gray-700 leading-relaxed min-h-[100px]">
              {typedText}
            </p>
            {typedText.length >= fullText[isIndonesian ? 'id' : 'en'].length && (
              <div className="flex gap-2 justify-center mt-6">
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={toggleLanguage}
                  className="bg-rose-100 text-rose-500 rounded-full py-2 px-4 text-sm font-semibold hover:bg-rose-200 transition-colors"
                >
                  {isIndonesian ? 'Translate to English 🇺🇸' : 'Terjemahkan ke Indonesia 🇮🇩'}
                </motion.button>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={onNext}
                  className="btn text-sm py-2 px-6"
                >
                   {isIndonesian ? 'Lihat Kenangan Kita 📸' : 'See Our Memories 📸'}
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {!isOpen && (
        <p className="mt-4 text-gray-500 animate-pulse">(Click to Open)</p>
      )}
    </div>
  );
};

export default LoveLetter;
