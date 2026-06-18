import React from "react";
import { contactInfo, socialLinks } from "../assets/contactData";

const ContactInfo = () => {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl text-gray-800 font-bold mb-6 font-heading font-bold ">
        Contact <span className="text-accent ">Information</span>
      </h2>
      <div className="space-y-8 mb-12">
        {contactInfo.map((contact) => (
          <div key={contact.id} className="flex items-start gap-4">
            <div className=" bg-accent-light flex items-center justify-center rounded-full  w-12 h-12">
              <contact.icon />
            </div>
            <div className="mt-4">
              <h4 className="font-heading font-bold mb-1 text-gray-800">
                {contact.title}
              </h4>
              <p className="text-gray-600 max-w-sm">{contact.value}</p>
            </div>
          </div>
        ))}
      </div>
      <div>
        <h4 className="text-2xl font-heading font-bold text-gray-800 mb-4">
          Follow <span className="text-accent">Us</span>
        </h4>
        <div className="flex items-center space-x-4">
          {socialLinks.map((link, idx) => (
            <a
              href="#"
              className="w-12 h-12 bg-accent-light hover:bg-accent transition-all duration-300 rounded-full flex items-center justify-center"
            >
              <link.icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
