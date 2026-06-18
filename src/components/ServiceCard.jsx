import React from "react";

import { services } from "../assets/servicesData";
import { FaCheck } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";

const ServiceCard = () => {
  return (
    <div className="bg-white  py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols md:grid-cols-3 gap-8 ">
           {services.map((item, idx) => (
          <div key={idx} className="bg-secondary rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300 cursor-pointer fade-in">
            <div className="bg-accent text-white rounded-full w-16 h-16 items-center justify-center flex mb-6">
              <item.icon  className="text-xl"/>
            </div>

            <h3 className="font-heading font-bold text-gray-800 mb-4 text-2xl">{item.title}</h3>
            <p className="text-gray-600 mb-6">{item.description}</p>
            <ul className="space-y-4 mb-6">
              {item.features.map((feature, i) => (
                <li key={i} className="flex items-center text-gray-600 gap-4">
                  <FaCheck className="text-accent"/>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="flex justify-center items-center bg-accent  text-white rounded-full px-6 py-2  gap-2">Learn More <FaArrowRight className="mx-3"/></button>
          </div>
        ))}
        </div>
       
      </div>
    </div>
  );
};

export default ServiceCard;
