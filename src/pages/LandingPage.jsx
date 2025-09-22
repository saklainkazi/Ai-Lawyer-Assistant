import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-navy text-white py-20 px-4 md:px-20"
      >
        <Hero />
      </motion.section>

      {/* How It Works */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 md:px-20 bg-softGray"
      >
        <HowItWorks />
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 md:px-20 bg-white"
      >
        <Features />
      </motion.section>

      {/* Testimonials */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 md:px-20 bg-softGray"
      >
        <Testimonials />
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-teal text-white py-20 px-4 md:px-20 flex flex-col items-center text-center rounded-lg m-4 md:m-20"
      >
        <h2 className="text-4xl font-bold mb-4">Ready to Consult with AI Lawyer?</h2>
        <p className="mb-6 max-w-xl">
          Get instant legal advice or find experienced lawyers for your case with just a click.
        </p>
        <Link
          to="/chat"
          className="px-8 py-4 bg-white text-teal font-bold rounded-lg shadow-lg hover:bg-gray-100 transition"
        >
          Chat with AI
        </Link>
      </motion.section>
    </div>
  );
}
