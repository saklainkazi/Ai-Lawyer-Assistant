import React from "react";
import { motion } from "framer-motion";
const placeholder = "https://via.placeholder.com/400x300?text=AI+Lawyer";

export default function Hero() {
  return (
    <div className="md:flex md:justify-between md:items-center">
      <div className="md:w-1/2">
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6"
        >
          AI-Powered Lawyer Assistant
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg mb-6 text-gray-200"
        >
          Get instant legal guidance, find expert lawyers, and simplify your legal processes with AI.
        </motion.p>
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          className="px-6 py-3 bg-teal text-white font-bold rounded-lg shadow hover:bg-teal-600 transition"
        >
          Get Started
        </motion.a>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
      >
        <img src={placeholder} alt="Hero" className="..." />

      </motion.div>
    </div>
  );
}
