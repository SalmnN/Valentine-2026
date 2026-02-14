import React from 'react';
import { motion } from 'framer-motion';

const Landing = ({ onNext }) => {
  return (
    <div className="text-center z-10 flex flex-col items-center">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl mb-6 font-dancing text-rose-500 drop-shadow-sm"
      >
        Hi My Love ❤️ <br />
        <span className="text-2xl md:text-3xl font-poppins text-gray-700 block mt-4">
          I made something for you…
        </span>
      </motion.h1>

      <motion.button
        whileHover={{ scale: 1.1, backgroundColor: '#ff4763' }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="btn mt-8"
      >
        Open My Valentine Gift 🎁
      </motion.button>
    </div>
  );
};

export default Landing;
