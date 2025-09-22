import React from "react";
import LawyerCard from "../components/LawyerCard";
import dummyLawyers from "../data/dummyLawyers";

export default function Lawyers() {
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10">
      <h2 className="text-4xl font-bold text-navy mb-8 text-center">Find a Lawyer</h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {dummyLawyers.map((lawyer) => (
          <LawyerCard key={lawyer.id} lawyer={lawyer} />
        ))}
      </div>
    </div>
  );
}
