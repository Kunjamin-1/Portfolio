import { CodeIcon } from "@phosphor-icons/react";
import React from "react";

const Card = ({ icon, skillName = "", discription = "", skills = [] }) => {
  return (
    <div className="p-6 rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 hover:border-[#8B5CF6]/50 transition-all group">
        
    {icon &&  <div className="w-12 h-12 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/30 transition-all">
       {icon}
       
      </div>}

      <h3 className="text-xl font-semibold mb-2">{skillName}</h3>

      <p className="text-sm text-gray-400 mb-4 leading-relaxed">
        {discription}
      </p>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => {
          return (
            <span className="text-xs px-3 py-1 rounded-full bg-[#8B5CF6]/10 text-[#A855F7] border border-[#8B5CF6]/20 font-mono">
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default Card;
