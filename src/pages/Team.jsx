import React from "react";
import PageHero from "../components/PageHero";
import { teamData } from "../assets/teamData";
import { IoDocumentText } from "react-icons/io5";
import TeamCard from "../components/TeamCard";
import { FaUser, FaUsers } from "react-icons/fa6";

const Team = () => {
  return (
    <div>
      <PageHero
        title={"Our"}
        highlight={"Teams"}
        description={
          "A talented team of architects, interior designers, and model makers dedicated to creating exceptional spaces."
        }
      />
      <div className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {teamData.map((team, idx) => (
              <TeamCard team={team} index={idx} />
            ))}
          </div>
        </div>
      </div>
      {/*call to action sectiom */}
      <div className="bg-accent py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 text-center">
            <div className="text-white text-left px-6">
              <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">Join Our Design Team</h2>
              <p className="mx-auto mb-6 text-md max-w-2xl">
                We're always looking for talented designers, architects, and
                creative minds to join our studio.
              </p>
              <button className="bg-white text-accent rounded-full px-6 py-2 cursor-pointer hover:bg-white/80 transition duration-300">View Open Position</button>
            </div>
            <div className="flex justify-center">
              <div className="bg-accent-light/40 rounded-full h-64 w-64 flex items-center justify-center">
              <FaUsers className=" text-white  text-7xl"/>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
