import { defaultEasing, motion } from "motion/react";
import { CodeIcon, DatabaseIcon, HardDrivesIcon, TreeStructureIcon } from "@phosphor-icons/react";

const expertise = [
   {
      icon: <CodeIcon weight='bold' className="w-6 h-6 text-[#8B5CF6]"/>,
      skillName: " Frontend Dev",
      discription:
        "Crafting pixel-perfect, responsive UIs with React, Next.js, and Tailwind CSS",
      skills: ["React", "Next.js", "Tailwind"],
    },
    {
      icon: <HardDrivesIcon weight='bold' className="w-6 h-6 text-[#8B5CF6]"/>,
      skillName: " Backend Dev",
      discription:
        "Building robust REST APIs and server-side logic with Node.js and Express.",
      skills: ["Node.js", "Express", "REST API"],
    },
    {
      icon: <DatabaseIcon weight='bold' className="w-6 h-6 text-[#8B5CF6]"/>,
      skillName: " Database",
      discription:
        "Crafting pixel-perfect, responsive UIs with React, Next.js, and Tailwind CSS",
      skills: ["React", "Next.js", "Tailwind"],
    },
    {
      icon: <TreeStructureIcon weight='bold' className="w-6 h-6 text-[#8B5CF6]"/>,
      skillName: " State Management",
      discription:
        "Managing complex application state with Redux Toolkit, Context API, and scalable frontend architecture patterns.",
      skills: ["Redux Toolkit", "Context API"],
    },
];

const WhatIBring = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What I Bring to the Table</h2>
          <p className="text-gray-400 text-lg">
            Specialized in building end-to-end web applications with modern technologies and best
            practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => (
            <motion.div
              key={item.skillName}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 hover:border-[#8B5CF6]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/30 transition-all">
               {item?.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">{item.skillName}</h3>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">{item.description}</p>

              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full bg-[#8B5CF6]/10 text-[#A855F7] border border-[#8B5CF6]/20 font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatIBring 