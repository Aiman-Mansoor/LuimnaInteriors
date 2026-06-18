import React from "react";
import PageHero from "../components/PageHero";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <div>
      <PageHero
        title={"Get In"}
        highlight={"Touch"}
        description={
          "Ready to start your home modeling project? Contact us today."
        }
      />
      <PageHero />
      <div className="bg-white py-24">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
              <ContactInfo />
              <ContactForm/>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
