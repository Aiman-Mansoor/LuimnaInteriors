import React from "react";
import { story } from "../assets/aboutData";
import { FaArrowRight } from "react-icons/fa";

const Story = () => {
  return (
    <div className="py-24 pt-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-2 gap-16 items-center">
        <div  className="fade-in">
          <span className="bg-accent-light text-accent rounded-full px-4 py-2">{story.badge}</span>
          <h2 className="text-2xl  md:text-4xl text-gray-800  font-heading font-bold mb-6 mt-6">
            Our <span className="text-accent ">{story.title}</span>
          </h2>
          {story.paragraphs.map((text, idx) => (
            <p key={idx} className="text-gray-800 mb-6 ">
              {text}
            </p>
          ))}
          <button className="bg-accent text-white flex rounded-full px-4 py-2 items-center gap-2 hover:-translate-y-1 transition-all duration-300 ease-in-out hover:bg-accent-hover cursor-pointer hover:shadow-lg">Mett Our Team <FaArrowRight/>
          </button>
        </div>
        <div className="fade-in">
          <div className="bg-accent rounded-3xl p-2 overflow-hidden shadow-2xl">
            <img src={story.image} alt="About designHeaven"  className="rounded-3xl w-full hover:scale-105 transition-transform duration-500" />
          </div>
            
        </div>
      </div>
    </div>
  );
};

export default Story;
