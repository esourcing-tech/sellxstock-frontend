"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="bg-white flex justify-center items-center py-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      <span className="ml-2 text-white">Loading...</span>
    </motion.div>
  );
}
