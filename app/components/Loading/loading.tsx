"use client";

import { motion } from "framer-motion";

export default function Loader() {
  const text = "SellxStock".split("");

  return (
    <div className="fixed inset-0 bg-transparent flex justify-center items-center z-50">

      <motion.div
        className="flex flex-col items-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated Text */}
        <div className="mt-6 flex space-x-1 text-4xl font-extrabold tracking-wide">
          {text.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 0, color: "#ffffff" }} // Initial white text
              animate={{
                y: [0, -12, 0, 12, 0], // Up-down wave motion
                color: ["#3b82f6", "#06b6d4", "#22d3ee", "#0ea5e9", "#3b82f6"], // Water-like shades
              }}
              transition={{
                duration: 1.2, // Wave speed
                delay: i * 0.1, // Stagger letters for wave effect
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
