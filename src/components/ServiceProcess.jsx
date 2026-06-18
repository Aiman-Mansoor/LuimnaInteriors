import React from "react";
import SectionHeader from "./SectionHeader";

import { processSteps } from "../assets/servicesData";

const ServiceProcess = () => {
  return (
    <div className="bg-secondary py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          badge={"Our Process"}
          title={"How We  "}
          highlight={"Work"}
          description={
            "A systematic approach to delivering exceptional design solutions."
          }
        />
        <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((process, idx) => (
            <div
              key={idx}
              className="text-center"
            >
                <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center  mb-6">
                <span className="text-2xl  text-white" >{process.step}</span>
              </div>
              <h4 className="font-heading font-bold text-2xl text-gray-800 mb-4">
                {process.title}
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                {process.description}
              </p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceProcess;
