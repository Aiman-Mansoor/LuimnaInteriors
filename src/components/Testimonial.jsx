import React from "react";
import SectionHeader from "./SectionHeader";
import { homePageData } from "../assets/homePageData";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  const { testimonials } = homePageData;

  return (
    <div className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          badge={"Client Story"}
          title={"What Our"}
          highlight={" Client Say"}
          description={
            "Hear from homeowners who transformed their living spaces with our designs."
          }
        />

        {/*testimonial cards*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {testimonials.items.map((testimonial, index) => (
            <div
              className=" fade-in bg-white rounded-2xl p-8 hover:-translate-y-5 transition-all duration-300 ease-in-out cursor-pointer"
              key={index}
            >
              {/*profile*/}
              <div className="flex items-center gap-4 mb-4">
                <img
                  className="rounded-full w-16 h-16 object-cover "
                  src={testimonial.image}
                  alt={testimonial.name}
                />
                <div>
                  <h4 className="font-heading font-bold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              {/*description*/}
              <p className="text-gray-600 mb-4 text-sm">
                {testimonial.quote}
              </p>
              {/*rating*/}
              <div className="flex text-yellow-400">
                {Array.from({ length: Math.floor(testimonial.rating) }).map((_, i) => (
                    <FaStar key={i}/>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
