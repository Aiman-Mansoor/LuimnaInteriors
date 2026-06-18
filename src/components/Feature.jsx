import React from "react";
import SectionHeader from "./SectionHeader";
import { homePageData } from "../assets/homePageData";

const Feature = () => {
    const {features}=homePageData
  return (
    <div className="py-20 bg-white">
      <div className=" max-w-6xl mx-auto px-6 ">
        <SectionHeader
          badge={"Why Chose Us"}
          title={"Premium"}
          highlight={"Design solution"}
          description={
            "We combine creativity with functionality to deliver exceptional home modeling experiences."
          }
        />
         {/* {feature cards} */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {
            features.items.map((feature,index)=>(
                <div key={index} className="bg-secondary rounded-2xl  p-8 hover:-translate-y-2 transition duration-300 ease-in-out cursor-pointer">
                    <div  className=" w-16 h-16 rounded-full text-white bg-accent flex items-center justify-center mb-6">
                        <feature.icon className="text-2xl"/>
                    </div>
                    <h2 className="text-gray-800 font-heading font-bold mb-4 text-2xl">
                        {feature.title}
                    </h2>
                    <p className="text-gray-600">{feature.description}</p>
                </div>
            ))
        }
         
      </div>
      </div>
     
    </div>
  );
};

export default Feature;
