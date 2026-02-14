import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
    const [hearts] = React.useState(() => 
        [...Array(15)].map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 10
        }))
    );

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
             {hearts.map((heart) => (
                 <motion.div
                    key={heart.id}
                    className="absolute text-pink-300 opacity-50 text-2xl"
                    initial={{ 
                        y: "100vh", 
                        x: heart.x + "vw", 
                        opacity: 0 
                    }}
                    animate={{ 
                        y: "-10vh", 
                        opacity: [0, 0.8, 0],
                        rotate: 360
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear"
                    }}
                 >
                     ❤️
                 </motion.div>
             ))}
        </div>
    );
};

export default FloatingHearts;
