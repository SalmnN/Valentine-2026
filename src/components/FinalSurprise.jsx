import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

const FinalSurprise = () => {
    const [noCount, setNoCount] = useState(0);
    const [yesPressed, setYesPressed] = useState(false);
    const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const noButtonPhrases = [
        "No 🙈",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    const getNoButtonText = () => {
        return noButtonPhrases[Math.min(noCount, noButtonPhrases.length - 1)];
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center -mt-16">
            {yesPressed && <Confetti width={windowSize.width} height={windowSize.height} />}
            
            {yesPressed ? (
                <>
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="mb-8"
                    >
                        <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="Bear Kiss" className="w-[300px]" />
                    </motion.div>
                    <div className="text-4xl md:text-6xl font-bold font-dancing text-rose-600 my-4">
                        YAYYY! ATAPUUU TOMATT CIPAAA! ❤️
                    </div>
                </>
            ) : (
                <>
                    <motion.img 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        src="https://media.tenor.com/vi7dxZyigk4AAAAi/cute-bear-love.gif" 
                        alt="Cute Bear" 
                        className="w-[200px] mb-8 rounded-full shadow-lg" 
                    />
                    <h1 className="text-4xl md:text-6xl font-dancing text-rose-600 mb-8 leading-tight">
                        Will You Be My Valentine Forever?
                    </h1>
                    <div className="flex flex-wrap justify-center gap-4 items-center">
                        <motion.button
                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg transform transition-transform"
                            style={{ fontSize: noCount * 20 + 20 }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setYesPressed(true)}
                        >
                           Yes 💖
                        </motion.button>

                        <motion.button
                            onClick={() => setNoCount(noCount + 1)}
                            whileHover={{ x: Math.random() * 100 - 50, y: Math.random() * 100 - 50 }}
                            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg relative"
                        >
                            {getNoButtonText()}
                        </motion.button>
                    </div>
                </>
            )}
        </div>
    );
};

export default FinalSurprise;
