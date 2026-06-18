import React from "react";

const SectionHeader = ({ badge, title, highlight, description }) => {
  return (
    <div className="text-center mb-16">
      <div className="bg-accent-light rounded-full inline-block px-6 py-2 text-accent mb-4">
        {/*badge*/}
        {badge}
      </div>
      <h2 className="text-gray-800 font-bold font-heading text-4xl md:text-5xl mb-4">
        {title}
        {"     "}
        <span className="text-accent">{highlight}</span>
      </h2>
      <p className="text-gray-800  max-w-2xl mx-auto">{description}</p>
    </div>
  );
};

export default SectionHeader;
