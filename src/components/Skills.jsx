import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import { SiJavascript, SiTailwindcss } from "react-icons/si";

const skills = [
  {
    icon: <FaReact />,
    name: "React",
    color: "text-cyan-400",
  },
  {
    icon: <FaHtml5 />,
    name: "HTML5",
    color: "text-orange-500",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS3",
    color: "text-blue-500",
  },
  {
    icon: <SiJavascript />,
    name: "JavaScript",
    color: "text-yellow-400",
  },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind CSS",
    color: "text-sky-400",
  },
  {
    icon: <FaPython />,
    name: "Python",
    color: "text-yellow-300",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    color: "text-gray-200",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-36 overflow-hidden">
      {/* Glow */}
      <div className="absolute left-0 top-20 w-80 h-80 rounded-full bg-pink-500/20 blur-[160px]" />
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-pink-500 font-semibold">
            Skills
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-5">Tech Stack</h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
            The technologies and tools I use to design, develop and build modern
            web experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-20">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              className="group relative rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-8 flex flex-col items-center justify-center hover:border-pink-500 transition duration-300 hover:shadow-[0_0_35px_rgba(255,0,128,.25)]"
            >
              {/* Glow */}

              <div className="absolute inset-0 rounded-3xl bg-pink-500/0 group-hover:bg-pink-500/5 transition" />

              <div className={`text-6xl ${skill.color}`}>{skill.icon}</div>

              <h3 className="mt-6 text-xl font-semibold">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
