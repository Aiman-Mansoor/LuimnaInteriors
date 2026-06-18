import React from "react";
import SectionHeader from "./SectionHeader";
import { timeline } from "../assets/aboutData";

const TimeLines = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div>
          <SectionHeader
            badge={"Our Journey"}
            title={"Milestones "}
            highlight={"Timeline"}
            description={"Key moments in our journey of design excellence."}
          />
        </div>
        <div className=" max-w-4xl mx-auto fade-in">
          <div className="space-y-12">
          {timeline.map((item, idx) => (
            <div
              Key={idx}
              className="flex flex-col md:flex-row items-center gap-6"
            >
              <div className="flex justify-center pt-1">
                <div className="bg-accent text-white rounded-full w-16 h-16 flex items-center justify-center font-semibold flex-shrink-0">
                  {item.year}
                </div>
              </div>

              <div className=" gap-1 bg-secondary rounded-2xl p-6 grow">
                <h2 className="text-xl font-heading font-bold text-gray-800">{item.title}</h2>
                <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeLines;
