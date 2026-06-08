import { motion } from "motion/react";

const milestones = [
  { title: "Started learning web development", year: "2024" },
  { title: "Built first React applications", year: "2025" },
  { title: "Learned backend development using Node.js and Express", year: "2025" },
  { title: "Built full-stack MERN applications", year: "2025" },
  { title: "Implemented Redux Toolkit and advanced state management", year: "2026" },
  { title: "Building MakeABlog and pursuing internship opportunities", year: "2026" },
];

const linear = () => {
  return (
    <section id="journey" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Developer Journey</h2>
          <p className="text-gray-40a0 text-lg">My path to becoming a MERN developer</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-linear-to-b from-[#8B5CF6] via-[#A855F7] to-[#8B5CF6]" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-20 pb-12 last:pb-0"
            >
              <div className="absolute left-6 w-5 h-5 rounded-full bg-[#8B5CF6] border-4 border-[#050816]" />
              <div className="p-6 rounded-xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{milestone.title}</h3>
                  <span className="text-sm font-mono text-[#8B5CF6]">{milestone.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default linear