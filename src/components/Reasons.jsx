import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reasons = [
  "You make my days better",
  "You make me smile without trying",
  "You support me always",
  "You are my safe place",
  "You are my favorite person",
  "You are my best friend"
];

const Reasons = ({ onNext }) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, reasons.length * 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-4xl text-center">
      <h2 className="text-3xl font-dancing text-rose-500 mb-8 drop-shadow-sm">
        Reasons I Love You 💖
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.5, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="p-6 bg-white rounded-2xl shadow-lg border-2 border-rose-100 flex items-center justify-center min-h-[120px]"
          >
            <p className="font-poppins text-lg font-medium text-gray-700">
              {reason}
            </p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn mt-12"
          >
            See Countdown ⏳
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Reasons;
