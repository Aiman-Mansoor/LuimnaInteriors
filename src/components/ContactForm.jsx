import React from "react";
import { services } from "../assets/contactData";

const ContactForm = () => {
  return (
    <div className="bg-secondary rounded-2xl p-8 shadow-lg">
      <h2 className="font-heading font-bold text-gray-800 text-2xl mb-6">
        Send us a Message
      </h2>
      <form action="" className="block mb-2 text-gray-600">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="" className="block mb-2 text-gary-600">
              Name
            </label>
            <input
              type="text"
              className="w-full px-6 py-2 rounded focus:outline-none border-2 border-accent/40 placeholder:text-xs"
              placeholder="Enter Your name"
            />
          </div>
          <div>
            <label htmlFor="" className="block mb-2 text-gary-600">
              Email
            </label>
            <input
              type="email"
              className="w-full px-6  py-2 rounded focus:outline-none border-2 border-accent/40 placeholder:text-xs"
              placeholder="Enter Your email"
            />
          </div>{" "}
        </div>
        <div className="mb-6">
          <label htmlFor="" className="block mb-2 text-gary-600">
            Phone
          </label>
          <input
            type="tel"
            placeholder="Enter your Phone Number"
            className="w-full border-2 rounded border-accent/40 px-6 py-2 focus:outline-none placeholder:text-xs"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="" className="block mb-2 text-gary-600">
            Services
          </label>
          <select
            name=""
            id=""
            className="w-full border-2 rounded border-accent/40 px-6 py-2 focus:outline-none placeholder:text-xs"
          >
            <option value="" className="text-gray-600">
              Select a Service
            </option>
            {services.map((service, idx) => (
              <option value="">{service}</option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="" className="block mb-2 text-gary-600">
            Message
          </label>
          <textarea
            name=""
            id=""
            row={4}
            placeholder="Enter you Message"
            className="w-full border-2 rounded border-accent/40 px-6 py-2 focus:outline-none placeholder:text-xs"
          ></textarea>
        </div>
        <button className="px-4 py-2 bg-accent text-white rounded-full cursor-pointer">
            Swnd Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
