import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { TerminalIcon } from "@phosphor-icons/react";

const commands = [
  { cmd: "whoami", output: "Kunj Amin" },
  { cmd: "role", output: "MERN Stack Developer" },
  { cmd: "current_project", output: "MakeABlog" },
  { cmd: "focus", output: "Frontend Architecture & Full Stack Development" },
  { cmd: "status", output: "Open For Internship Opportunities" },
  { cmd: "tech", output: "React Redux Node MongoDB Express Tailwind" },
];

const InteractiveTerminal = () => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < commands.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-white/10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <TerminalIcon weight="bold" className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-500 font-mono">terminal</span>
            </div>
          </div>

          <div className="p-6 font-mono text-sm">
            {commands.slice(0, visibleLines).map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#8B5CF6]">➜</span>
                  <span className="text-[#A855F7]">~</span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "auto" }}
                    className="text-gray-300 overflow-hidden"
                  >
                    {item.cmd}
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-[#8B5CF6]"
                  />
                </div>
                <div className="text-gray-400 pl-6">{item.output}</div>
              </motion.div>
            ))}
            {visibleLines >= commands.length && (
              <div className="flex items-center gap-2">
                <span className="text-[#8B5CF6]">➜</span>
                <span className="text-[#A855F7]">~</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-[#8B5CF6]"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default InteractiveTerminal