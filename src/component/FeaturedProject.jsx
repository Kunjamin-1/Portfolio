import { ArrowSquareOutIcon, GithubLogoIcon } from "@phosphor-icons/react";
import Button from "./ui/Button";
import { motion } from "motion/react";

const FeaturedProject = () => {
  return (
 <section id="projects" className="py-20 px-6">
  <div className="max-w-7xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Featured Project
      </h2>

      <p className="text-gray-400 text-lg">
        My flagship full-stack application
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 p-8 md:p-12"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
        <div className="space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#8B5CF6]/20 text-[#A855F7] text-sm font-mono">
            Full-Stack MERN
          </div>

          <h3 className="text-4xl md:text-5xl font-bold">
            FreeTune
          </h3>

          <p className="text-lg text-gray-400 leading-relaxed">
            FreeTune is a full-stack music streaming platform designed to
            deliver a modern listening experience. Users can browse music,
            manage playlists, authenticate securely, and enjoy a responsive
            interface optimized for multiple devices.
          </p>

          <p className="text-gray-400 leading-relaxed">
            The application demonstrates advanced state management,
            reusable component architecture, authentication workflows,
            and scalable frontend design.
          </p>
        </div>

        <div className="relative">
          <div className="aspect-video rounded-xl bg-linear-to-br from-[#1F2937] to-[#111827] border border-white/10 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="text-6xl mb-4">🎵</div>
              <p className="text-gray-400">Desktop Screenshot</p>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 w-32 aspect-9/19 rounded-lg bg-linear-to-br from-[#1F2937] to-[#111827] border border-white/10 flex items-center justify-center">
            <div className="text-2xl">📱</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h4 className="text-xl font-semibold mb-4">
            Technical Highlights
          </h4>

     <ul className="space-y-3">
                {[
                  "Redux Toolkit State Management",
                  "Authentication System",
                  "Responsive Design",
                  "Component Reusability",
                  "API Integration",
                  "Clean Architecture",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-2" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">
            Engineering Challenges
          </h4>

      <ul className="space-y-3">
                {[
                  "Migrated global state management from Context API to Redux Toolkit",
                  "Refactored reusable UI components to improve maintainability",
                  "Improved application scalability through better state organization",
                  "Enhanced authentication workflows and user experience",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#A855F7] mt-2" />
                    <span className="text-gray-300 text-sm">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Button
        btnStyle="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] transition-all text-white">
          <ArrowSquareOutIcon weight="bold" className="w-4 h-4" />
          Live Demo
        </Button>

           <a target="_blank" href="https://github.com/Kunjamin-1/Free-Tune" className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-all text-white">
           <GithubLogoIcon weight="bold" className="w-4 h-4"/>
              GitHub Repository
            </a>

        {/* <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-all text-white">
          <FileText className="w-4 h-4" />
          Case Study
        </button> */}
      </div>
    </motion.div>
  </div>
</section>
  );
};

export default FeaturedProject;