import React from "react";
import { FaAward, FaCalendarAlt, FaPlay, FaTrophy } from "react-icons/fa";
import { homePageData } from "../assets/homePageData";

const Hero = () => {
  const { hero } = homePageData;
  return (
    <div className=" py-20 min-h-screen flex items-center justify-center bg-gradient-to-b
    from-primary to-secondary">
      {/* className=" py-20 min-h-screen flex items-center justify-center bg-linear-t-b
    from-primary to-secondary" */}
      <div  className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/*left side*  className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12"*/}
        <diiv>
          {/*badge*/}
          <div className=" inline-block items-center px-4 py-2  rounded-full bg-accent-light text-accent mb-6 ">
            <div className="flex items-center gap-2 text-sm">
              <FaAward />
              {hero.badge}
              {/* Award winning design Studio */}
            </div>
          </div>
          {/*section heading*/}
          <h1 className="text-5xl md:text-6xl lg:text-7xl  font-bold mb-6 font-heading text-gray-800">
            {hero.title.normal}
            {""}
            <span className="text-accent">{hero.title.highlight} </span>
            {hero.title.end}
          </h1>
          {/*summary*/}
          <p className=" text-gray-600 text-lg max-w-xl  mb-10">
            {hero.description}
          </p>
          {/* CTA buttons*/}
          <div className="flex gap-4 flex-wrap">
            <button
              className="px-8 py-3 bg-accent text-white rounded-full flex items-center gap-2 cursor-pointer transition-all duration-300 ease-in-out
            hover:bg-accent-hover hover:-translate-y-0.5  "
            >
              <FaCalendarAlt />
              Book Consultation
            </button>
            <button className="border-2 border-accent text-acent px-8 py-3 rounded-full flex items-center gap-2 cursor-pointer transition-all duration-300 ease-in-out hover:bg-accent-light hover:-translate-y-0.5">
              <FaPlay />
              Watch Projects
            </button>
          </div>
          {/*stats*/}
          <div className="grid grid-cols-3 gap-8 mt-16">
            {hero.stats.map((stat, idx) => (
              <div key={idx}>
                <h3 className="text-gray-800 font-bold font-heading text-3xl">
                  {stat.value}
                </h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </diiv>
        {/*right side*/}
        <div>
          <div className="relative">
            {/*image*/}
            <div className="bg-accent-light rounded-3xl p-2 shadow-2xl overflow-hidden"><img className="rounded-3xl w-full hover:scale-105 transition-transform duration-500" src={hero.image.src} alt={hero.image.alt} /></div>
            {/*floating card*/}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl w-64">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                        < FaTrophy className="text-white text-xl"/>
                    </div>
                   
                    <h4 className="font-heading text-gray-8000 font-bold">Design Excellence</h4>

                </div>
                <p className="text-sm text-gray-600">
                        2026 International Design Award Winer
                    </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
