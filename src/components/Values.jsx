import React from "react";
import SectionHeader from "./SectionHeader";
import { values } from "../assets/aboutData";

const Values = () => {
  return (
    <div className="py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <div>
          <SectionHeader
            badge={"Our Values"}
            title={"What"}
            highlight={"Drive Us"}
            description={
              "The core principles that guide every project we undertake."
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="r flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mb-4">
                    <item.icon  className="text-2xl"/>
                  </div>
                  <h2 className="text-gray-700 font-heading mb-4 font-bold text-2xl">{item.title}</h2>
                  <p className="text-gray-600 text-center text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Values;
