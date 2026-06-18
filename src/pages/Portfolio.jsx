import React, { useState } from "react";
import PageHero from "../components/PageHero";
import PortfolioFilter from "../components/PortfolioFilter";
import { projects } from "../assets/portfolioData";
import PortfolioCard from "../components/PortfolioCard";
import { FaArrowRight } from "react-icons/fa6";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));
  return (
    <div>
      <PageHero
        title={"Our"}
        highlight={"Portfolios"}
        description={
          "Explore our award-winning home modeling projects that showcase our design excellence."
        }
      />
      <PortfolioFilter active={activeFilter} setActive={setActiveFilter} />

      <div className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <PortfolioCard item={project} index={idx} />
            ))}
          </div>
          <div className="flex justify-center mt-16">
            <button className="flex items-center jutify-center gap-2 bg-accent px-6 py-2 rounded-full text-white cursor-pointer">
              View All Projects
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
