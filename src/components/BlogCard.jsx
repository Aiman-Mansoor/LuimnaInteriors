import React from "react";
import { FaArrowRight, FaCalendar, FaClock } from "react-icons/fa6";

const BlogCard = ({ post }) => {
  return (
    <div className="bg-secondary rounded-2xl overflow-hidden hover:-translate-y-2 duration-300 cursor-pointer fade-in">
      {/**image */}
      <div>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-gray-600 text-xs mb-6">
          <span className="flex items-center gap-2"><FaCalendar/>
          {post.date}</span>
          <span className="flex items-center gap-2">
            <FaClock/>
            {post.readTime}
          </span>
        </div>
        <h2 className="text-gray-800 font-bold font-heading mb-6">{post.title}</h2>
        <p className="text-gray-600 mb-6 text-sm">{post.description}</p>
        <button className="text-accent flex items-center gap-2 cursor-pointer">
          Read Article
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
