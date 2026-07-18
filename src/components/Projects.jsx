import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import resumeCraft from "../assets/resumeCraft.png";
import studyflow from "../assets/studyFlow.png";
import currency from "../assets/currency.png";
import cafe from "../assets/cafe.png";
import tictac from "../assets/tictac.png";
import dice from "../assets/dice.png";
import card from "../assets/card.png";

const projects = [
  {
    title: "Resume Builder",
    image: resumeCraft,
    description:
      "A modern ATS friendly resume builder with live preview, PDF export and responsive UI.",
    tech: ["React", "Tailwind", "ReactHooks", "JavaScript"],
    github: "https://github.com/rushhhda/resumeCraft",
    live: "https://resumecraaft.netlify.app/",
  },
  {
    title: "StudyFlow",
    image: studyflow,
    description:
      "A productivity study app with Pomodoro timer, notes and task management.",
    tech: ["React", "tailwind", "ReactHooks", "LocalStorage", "JavaScript"],
    github: "https://github.com/rushhhda/studyFlow",
    live: "https://studyyflo.netlify.app/",
  },
  {
    title: "Currency Converter",
    image: currency,
    description:
      "A simple and responsive currency converter built using React and a live exchange rate API.",
    tech: ["React", "tailwind", "Rate Exchange API", "JavaScript"],
    github: "https://github.com/rushhhda/currencyConverter",
    live: "https://currencconvorterr.netlify.app/",
  },
  {
    title: "Profile Card Creator",
    image: card,
    description: "Profile card creator with log in and add account features.",
    tech: ["React", "Javascript", "tailwind", "localStorage"],
    github: "https://github.com/rushhhda/profileCreator",
    live: "https://popxprofile.netlify.app/",
  },
  {
    title: "Cafe landing page",
    image: cafe,
    description: "Cafe Website including Menu and Visit page",
    tech: ["HTML", "CSS"],
    github: "https://github.com/rushhhda/cafe-website",
    live: "https://brewandbrown.netlify.app/",
  },
  {
    title: "TIC TAC TOE",
    image: tictac,
    description: "Tic-Tac-Toe game",
    tech: ["HTML", "CSS", "Javascript"],
    github: "https://github.com/rushhhda/tic-tac-toe",
    live: "https://tictacctoegame.netlify.app/",
  },
  {
    title: "Dice Game",
    image: dice,
    description: "A fun two-player dice game",
    tech: ["HTML", "CSS", "Javascript"],
    github: "https://github.com/rushhhda/Pig-game",
    live: "https://dycegame.netlify.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-36 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 w-80 h-80 rounded-full bg-pink-500/20 blur-[170px]" />
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-pink-500 font-semibold">
            Portfolio
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">Featured Work</h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            Some of the projects I've enjoyed building, focusing on clean
            design, performance and user experience.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="mt-28 space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -150 : 150,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden border border-pink-500/20"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-5">
                  <a
                    href={project.live}
                    className="px-6 py-3 rounded-full bg-pink-500 hover:bg-pink-600 transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    className="px-6 py-3 rounded-full border border-white hover:bg-white hover:text-black transition"
                  >
                    GitHub
                  </a>
                </div>
              </motion.div>

              {/* Content */}
              <div>
                <span className="uppercase tracking-[5px] text-pink-500">
                  Project {index + 1}
                </span>

                <h3 className="text-5xl font-bold mt-4">{project.title}</h3>

                <p className="text-gray-400 mt-8 leading-8 text-lg">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-5 py-2 rounded-full bg-pink-500/10 border border-pink-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 mt-10">
                  <a
                    href={project.github}
                    className="text-3xl hover:text-pink-500 transition duration-300"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href={project.live}
                    className="text-3xl hover:text-pink-500 transition duration-300"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
