import React from "react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa6";

const TeamCard = ({ team, index }) => {
  return (
    <div key={index} className="bg-secondary rounded-2xl overflow-hidden shadow hover:-translate-y-10 transition-all duration-300 cursor-pointer fade-in">
      <img src={team.image} alt={team.name} className="h-64 w-full mb-6 object-cover" />
      <div className="p-6">
        <h2 className="Font-heading text-gray-800 font-bold mb-4 text-xl">{team.name}</h2>
        <p className="font-medium text-accent mb-4">{team.role}</p>
        <p className="text-xs text-gray-500 mb-4">{team.bio}</p>
        <div className="flex items-center text-gray-400 space-x-4">
          <FaLinkedin/>
          <FaInstagram/>
          <FaTwitter/>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
