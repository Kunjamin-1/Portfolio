import React from "react";
import { motion } from "motion/react";
import Button from "./ui/Button";
import { ArrowRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react";

const HeroSection = () => {
  const containerVariations = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const cardVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-6"
            variants={containerVariations}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="flex items-center gap-2 text-lg"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <span className="text-4xl">👋</span>
              <span className="text-gray-300">Hey, I'm Kunj Amin</span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              MERN Developer crafting{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-500 to-purple-500">
                full-stack experiences
              </span>{" "}
              that scale.
            </motion.h1>

            <motion.p
              className="text-lg text-gray-400 leading-relaxed"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              I build modern applications with React, Redux Toolkit, Node.js,
              Express, and MongoDB while focusing on architecture, performance,
              and user experience.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <Button btnStyle="group flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 transition-all text-white">
                View Projects
                <ArrowRightIcon weight="bold" className="h-4 w-4"/>
              </Button>

              <Button btnStyle="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-all text-white">
              <DownloadSimpleIcon weight="bold" className="h-4 w-4"/>
                Download Resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <div className="relative hidden lg:block h-125">
            <motion.div
              className="absolute top-0 right-0 w-72 p-6 rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10"
              variants={cardVariants}
              animate="float"
              style={{ translateY: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-2xl mb-2">🎵</div>

              <h3 className="font-semibold text-white mb-1">FreeTune</h3>

              <p className="text-sm text-gray-400">
                Refactored Redux Architecture
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              animate="float"
              style={{ translateY: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute top-40 right-20 w-72 p-6 rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10"
            >
              <div className="text-2xl mb-2">✍️</div>

              <h3 className="font-semibold text-white mb-1">MakeABlog</h3>

              <p className="text-sm text-gray-400">
                Building Rich Text Editor Integration
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              animate="float"
              style={{ translateY: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute top-80 right-8 w-72 p-6 rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10"
            >
              <div className="text-2xl mb-2">📚</div>

              <h3 className="font-semibold text-white mb-1">Learning</h3>

              <p className="text-sm text-gray-400">
                Backend Scalability & Clean Architecture
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
