import React from "react";

const Newsletter = () => {
  return (
    <div className="bg-accent-light py-20 ">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-bold font-heading text-4xl text-gray-900 md:text-5xl mb-6">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-gray-600  max-w-2xl mx-auto mb-6">
            Get design tips, project inspiration, and exclusive offers directly
            to your inbox.
          </p>
        </div>
          <form action="submit" className="max-w-xl mx-auto flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="grow bg-gray-900 border-gray-600 placeholder:text-white placeholder:text-sm  text-white mx-4 py-4 px-6 rounded-full focus:outline-none"
            />
            <button className="rounded-full bg-accent px-6 py-4  text-white font-bold cursor-pointer ">
              Subscribe
            </button>
          </form>
      </div>
    </div>
  );
};

export default Newsletter;
