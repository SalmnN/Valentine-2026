import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = ({ onNext }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Target next Feb 14
    const targetDate = new Date();
    targetDate.setFullYear(2027, 1, 14); // Year, Month (0-based), Date
    targetDate.setHours(0, 0, 0, 0);

    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center bg-white/70 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-2 border-rose-200">
      <h2 className="text-3xl md:text-4xl font-dancing text-rose-500 mb-8">
        Countdown to Our Next Valentine Together 💖
      </h2>
      
      <div className="flex gap-4 md:gap-8 justify-center text-rose-600 font-mono text-3xl md:text-5xl font-bold">
        <div className="flex flex-col items-center">
          <span>{timeLeft.days.toString().padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-gray-500 font-sans mt-2">Days</span>
        </div>
        <span>:</span>
        <div className="flex flex-col items-center">
          <span>{timeLeft.hours.toString().padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-gray-500 font-sans mt-2">Hours</span>
        </div>
        <span>:</span>
        <div className="flex flex-col items-center">
          <span>{timeLeft.minutes.toString().padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-gray-500 font-sans mt-2">Minutes</span>
        </div>
        <span>:</span>
        <div className="flex flex-col items-center">
          <span>{timeLeft.seconds.toString().padStart(2, '0')}</span>
          <span className="text-xs md:text-sm text-gray-500 font-sans mt-2">Seconds</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="btn mt-12 bg-rose-500 hover:bg-rose-600"
      >
        Click for Final Surprise ❤️
      </motion.button>
    </div>
  );
};

export default Countdown;
