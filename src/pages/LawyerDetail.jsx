import React from "react";
import { useParams } from "react-router-dom";
import dummyLawyers from "../data/dummyLawyers";
import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

export default function LawyerDetail() {
  const { id } = useParams();
  const lawyer = dummyLawyers.find((l) => l.id === parseInt(id));

  if (!lawyer) {
    return <div className="text-center text-red-500 mt-20">Lawyer not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white shadow-lg rounded-xl p-8 flex flex-col md:flex-row gap-8"
      >
        {/* Photo */}
        <div className="md:w-1/3 flex justify-center">
          <img
            src={lawyer.photo}
            alt={lawyer.name}
            className="w-48 h-48 rounded-full shadow-lg object-cover"
          />
        </div>

        {/* Info */}
        <div className="md:w-2/3 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">{lawyer.name}</h2>
            <p className="text-teal font-semibold mb-2">{lawyer.specialty}</p>
            <p className="text-gray-600 mb-2">Experience: {lawyer.experience}</p>
            <p className="text-gray-600 mb-4">Rating: {lawyer.rating} ⭐</p>
            <p className="text-gray-700">{lawyer.description}</p>
          </div>

          {/* Contact Form */}
          <div className="mt-6">
            <ContactForm lawyerName={lawyer.name} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
