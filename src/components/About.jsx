import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaGraduationCap,
  FaRocket,
  FaHeart,
} from "react-icons/fa";

const cards = [
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    desc: "Creating responsive and interactive user interfaces using React and Tailwind CSS.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Learning",
    desc: "Always exploring what's possible with code.",
  },
  {
    icon: <FaRocket />,
    title: "Goal",
    desc: "Aspiring to build a career where creativity meets technology, embracing new challenges and evolving with every innovation.",
  },
  {
    icon: <FaHeart />,
    title: "Passion",
    desc: "I enjoy transforming ideas into beautiful digital experiences with clean code.",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-36 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-0 top-20 w-80 h-80 bg-pink-600/20 blur-[160px] rounded-full" />
      <div className="absolute right-0 bottom-20 w-96 h-96 bg-fuchsia-600/20 blur-[180px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-pink-500 font-semibold tracking-[6px] uppercase">
            About Me
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Building the Future,
            <br />
            One Pixel at a Time.
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-8">
            I'm a passionate Frontend Developer who loves creating modern,
            elegant and responsive web applications. I enjoy solving problems
            through code and constantly learning new technologies to improve my
            craft.
          </p>
        </motion.div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-10">
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-pink-500/30 blur-3xl rounded-full" />

              <h3 className="text-3xl font-bold mb-6">Who am I?</h3>

              <p className="text-gray-400 leading-8 mb-6">
                I'm Rushda, a self-driven Frontend Developer passionate about
                building beautiful interfaces that deliver an exceptional user
                experience.
              </p>

              <p className="text-gray-400 leading-8 mb-6">
                My focus is writing clean, maintainable code while crafting
                modern designs with smooth animations, accessibility, and
                performance in mind.
              </p>

              <p className="text-gray-400 leading-8">
                Currently expanding my expertise in React, Tailwind CSS, Framer
                Motion and Full Stack Development.
              </p>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-8 transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-3xl text-pink-400 mb-6">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">{card.title}</h3>

                <p className="text-gray-400 leading-7">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
