import React, { useState } from "react";
import { FaBars, FaCalendarAlt } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { FaLightbulb } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const navItems = [
    { id: "", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "team", label: "Team" },
    { id: "blog", label: "Blog" },
  ];
  const [openMobileMenu, setOpenMobileMenu] = useState(false);

  return (
    <div className="w-full fixed shadow-lg z-50 py-4 px-4 backdrop-blur-3xl bg-white/100">
      <div className="max-w-6xl flex items-center justify-between mx-auto py-6">

        {/* Logo */}
        <Link to={"/"} className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <FaLightbulb className="text-white text-xl" />
          </div>
          <div className="font-heading items-center justify-center text-2xl font-bold text-gray-800">
            Lumina <span className="text-accent">Interiors</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.id === "" ? "/" : `/${item.id}`}
              className={({ isActive }) =>
                `relative font-medium transition-all duration-300 ${
                  isActive
                    ? "text-accent after:w-full"
                    : "text-gray-700 after:w-0 hover:text-accent hover:after:w-full"
                } after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-0.5 after:bg-accent after:transition-all after:duration-300`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to={"/contact"}
            className="px-6 py-2 bg-accent text-white rounded-full hover:bg-accent-hover transition-all duration-300"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden cursor-pointer"
          onClick={() => setOpenMobileMenu(!openMobileMenu)}
        >
          {openMobileMenu ? (
            <FaXmark className="text-2xl text-accent" />
          ) : (
            <FaBars className="text-2xl text-accent" />
          )}
        </button>
      </div>

      {/* Mobile menu items */}
      {openMobileMenu && (
        <div className="md:hidden mt-2 pb-4 border-t border-gray-100">
          <div className="flex flex-col space-y-4 pt-4 px-2">
            {navItems.map((item) => (
              <Link
                to={item.id === "" ? "/" : `/${item.id}`}
                key={item.id}
                className="text-gray-700 font-medium hover:text-accent transition-colors duration-200"
                onClick={() => setOpenMobileMenu(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to={"/contact"}
              className="px-6 py-3 bg-accent text-white rounded-full flex items-center justify-center gap-2 hover:bg-accent-hover transition-all duration-300"
              onClick={() => setOpenMobileMenu(false)}
            >
              <FaCalendarAlt />
              Contact
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;