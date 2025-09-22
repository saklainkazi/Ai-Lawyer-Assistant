import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LawyerCard({ lawyer }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center"
    >
      <img
        src={lawyer.photo}
        alt={lawyer.name}
        className="w-24 h-24 rounded-full mb-4 object-cover"
      />
      <h3 className="font-semibold text-lg">{lawyer.name}</h3>
      <p className="text-gray-500">{lawyer.specialty}</p>
      <p className="text-gray-600">Rating: {lawyer.rating} ⭐</p>
      <Link
        to={`/lawyer/${lawyer.id}`}
        className="mt-3 px-4 py-2 bg-teal text-white rounded-lg hover:bg-teal-600 transition"
      >
        View Profile
      </Link>
    </motion.div>
  );
}
