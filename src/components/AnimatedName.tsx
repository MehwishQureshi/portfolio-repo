import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedNameProps {
  name: string;
  className?: string;
}

const AnimatedName = ({ name, className = "" }: AnimatedNameProps) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const letters = name.split("");

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Main text */}
      <motion.span
        className="relative z-10 inline-block"
        style={{
          textShadow: `
            0 0 10px hsl(185 100% 60% / 0.5),
            0 0 20px hsl(185 100% 60% / 0.3),
            0 0 30px hsl(185 100% 60% / 0.2)
          `,
        }}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
              duration: 0.5,
              type: "spring",
              stiffness: 200,
            }}
            whileHover={{
              scale: 1.2,
              color: "hsl(185 100% 60%)",
              textShadow: `
                0 0 20px hsl(185 100% 60% / 0.8),
                0 0 40px hsl(185 100% 60% / 0.6),
                0 0 60px hsl(185 100% 60% / 0.4)
              `,
              transition: { duration: 0.2 },
            }}
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.span>

      {/* Glitch effect layers */}
      {glitch && (
        <>
          <motion.span
            className="absolute inset-0 z-0 inline-block text-cyan-500 opacity-80"
            style={{
              clipPath: "inset(0 0 50% 0)",
              transform: "translateX(-2px)",
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
            }}
            animate={{
              x: [-2, 2, -2],
            }}
            transition={{
              duration: 0.15,
              repeat: 3,
            }}
          >
            {name}
          </motion.span>
          <motion.span
            className="absolute inset-0 z-0 inline-block text-purple-500 opacity-80"
            style={{
              clipPath: "inset(50% 0 0 0)",
              transform: "translateX(2px)",
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
            }}
            animate={{
              x: [2, -2, 2],
            }}
            transition={{
              duration: 0.15,
              repeat: 3,
            }}
          >
            {name}
          </motion.span>
        </>
      )}

      {/* Scanning line effect */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, hsl(185 100% 60% / 0.1) 50%, transparent 100%)",
          height: "2px",
        }}
        animate={{
          y: [0, 100, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </motion.span>
  );
};

export default AnimatedName;

