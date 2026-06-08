import {
  CodeIcon,
  DatabaseIcon,
  HardDrivesIcon,
  WrenchIcon,
} from "@phosphor-icons/react";

const SkillsSection = () => {
  const skillsArr = [
    {
      technologyName: "Frontend Development",
      svg: <CodeIcon weight="bold" className="w-8 h-8 text-white" />,
      cardClassName:
        "from-blue-500/20 to-blue-600/20 border-blue-500/30 ",
      skillName: [
        {
          name: "React",
          level: "Intermediate",
          className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        },
        {
          name: "Redux Toolkit",
          level: "Intermediate",
          className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        },
        {
          name: "JavaScript (ES6+)",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Tailwind CSS",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "HTML5",
          level: "Expert",
          className: "bg-green-500/20 text-green-400 border-green-500/30",
        },
        {
          name: "CSS3",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Responsive Design",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
      ],
    },

    {
      technologyName: "Backend Development",
      svg: <HardDrivesIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />,
      cardClassName:
        "from-green-500/20 to-green-600/20 border-green-500/30",
      skillName: [
        {
          name: "Node.js",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Express.js",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "REST APIs",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Authentication & Authorization",
          level: "Intermediate",
          className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        },
        {
          name: "Middleware",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
      ],
    },

    {
      technologyName: "Database",
      svg: <DatabaseIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />,
      cardClassName:
        "from-purple-500/20 to-purple-600/20  border-purple-500/30",
      skillName: [
        {
          name: "MongoDB",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Mongoose",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Database Design",
          level: "Intermediate",
          className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        },
        {
          name: "Query Optimization",
          level: "beginner",
          className: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        },
      ],
    },

    {
      technologyName: "Tools & Technologies",
      svg: <WrenchIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />,
         cardClassName:"from-orange-500/20 to-orange-600/20 border border-orange-500/30 ",
      skillName: [
        {
          name: "Git & GitHub",
          level: "beginner",
          className: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        },
        {
          name: "VS Code",
          level: "Expert",
          className: "bg-green-500/20 text-green-400 border-green-500/30",
        },
        {
          name: "NPM/Yarn",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Postman",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
        {
          name: "Chrome DevTools",
          level: "Advanced",
          className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        },
      ],
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & Technologies
          </h2>

          <p className="text-gray-400 text-lg">
            My technical expertise and proficiency levels
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
     
          {skillsArr.map((skill) => {
            return (
              <div
                key={skill.technologyName}
                className={`p-6 rounded-2xl bg-linear-to-br ${skill?.cardClassName} border backdrop-blur-sm hover:scale-105 transition-transform`}
              >
                <div className="flex items-center gap-3 mb-4">
                  {skill?.svg}
                  <h3 className="text-xl font-semibold">
                    {skill?.technologyName}
                  </h3>
                </div>

                <div className="space-y-2">
                  {skill.skillName.map((name) => {
                    return (
                      <div
                        key={name?.name}
                        className={`flex items-center justify-between gap-2 p-2 rounded-lg bg-[#111827]/50 hover:bg-[#1F2937]/50 transition-colors`}
                      >
                        <span className="text-sm text-gray-300">
                          {name?.name}
                        </span>

                        <span
                          className={`text-xs px-2 py-1 rounded-full border ${name?.className}`}
                        >
                          {name?.level}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {/* <div className="p-6 rounded-2xl bg-linear-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 backdrop-blur-sm hover:scale-105 transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-white"
              >
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
              </svg>

              <h3 className="text-xl font-semibold">Frontend Development</h3>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#111827]/50 hover:bg-[#1F2937]/50 transition-colors">
                <span className="text-sm text-gray-300">React</span>

                <span className="text-xs px-2 py-1 rounded-full border bg-blue-500/20 text-blue-400 border-blue-500/30">
                  Advanced
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#111827]/50 hover:bg-[#1F2937]/50 transition-colors">
                <span className="text-sm text-gray-300">Redux Toolkit</span>

                <span className="text-xs px-2 py-1 rounded-full border bg-blue-500/20 text-blue-400 border-blue-500/30">
                  Advanced
                </span>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
