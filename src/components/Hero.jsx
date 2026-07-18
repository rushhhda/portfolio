import { motion } from "framer-motion";
import {
  FaReact,
  FaJsSquare,
  FaFigma,
  FaCode,
  FaArrowRight,
  FaDownload,
  FaFolderOpen,
  FaRocket,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import resume from "../assets/Resume.pdf";
import avatar from "../assets/avatar.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-32">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px] -z-20" />

      {/* Pink glow */}
      <div className="absolute top-1/2 right-0 w-[650px] h-[650px] bg-pink-600/30 rounded-full blur-[160px] -translate-y-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-pink-500/30 bg-pink-500/10 text-gray-200 text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-pink-500" />
            Available for new opportunities
          </div>

          {/* Hello */}
          <p className="text-3xl text-gray-200 mb-4">👋 Hello, I’m</p>

          {/* Name */}
          <h1 className="text-7xl md:text-[8rem] font-extrabold leading-[0.9] tracking-[-4px]">
            Rushda<span className="text-pink-500">.</span>
          </h1>

          {/* Role */}
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
            Frontend Developer
          </h2>

          {/* Divider */}
          <div className="w-20 h-[3px] bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-full mt-8" />

          {/* Description */}
          <p className="mt-8 text-gray-400 text-xl leading-10 max-w-xl">
            I build modern, beautiful and interactive web experiences that make
            an impact.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-12">
            <a
              href="#projects"
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-medium flex items-center gap-3 shadow-[0_0_35px_rgba(255,79,168,0.45)] hover:scale-105 transition"
            >
              View Projects
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </a>

            <a
              href={resume}
              className="px-8 py-4 rounded-2xl border border-pink-500/40 bg-white/5 backdrop-blur-md text-white font-medium flex items-center gap-3 hover:bg-pink-500/10 hover:border-pink-500 transition"
            >
              Download Resume
              <FaDownload />
            </a>
          </div>

          {/* Scroll down */}
          <div className="mt-20 flex items-center gap-4 text-gray-500"></div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          {/* Orbit ring */}
          <div className="absolute w-[560px] h-[560px] rounded-full border border-pink-500/20" />
          <div className="absolute w-[620px] h-[620px] rounded-full border border-dashed border-pink-500/10 animate-spin [animation-duration:24s]" />

          {/* Avatar glow */}
          <div className="absolute w-[430px] h-[430px] rounded-full bg-gradient-to-r from-pink-500/35 to-fuchsia-500/35 blur-[120px]" />

          {/* Avatar */}
          <motion.img
            src={avatar}
            alt="Rushda avatar"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-[500px] drop-shadow-[0_0_55px_rgba(255,79,168,0.45)]"
          />

          {/* Floating icons */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-10 left-6 w-20 h-20 rounded-full border border-pink-500/30 bg-[#0F0A18]/80 backdrop-blur-md flex items-center justify-center text-cyan-400 text-4xl shadow-[0_0_30px_rgba(34,211,238,0.25)]"
          >
            <FaReact />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute top-36 left-0 w-20 h-20 rounded-full border border-pink-500/30 bg-[#0F0A18]/80 backdrop-blur-md flex items-center justify-center text-cyan-400 text-4xl shadow-[0_0_30px_rgba(34,211,238,0.25)]"
          >
            <SiTailwindcss />
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-24 left-8 w-20 h-20 rounded-full border border-pink-500/30 bg-[#0F0A18]/80 backdrop-blur-md flex items-center justify-center text-yellow-300 text-4xl shadow-[0_0_30px_rgba(250,204,21,0.25)]"
          >
            <FaJsSquare />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.8, repeat: Infinity }}
            className="absolute top-24 right-0 w-20 h-20 rounded-full border border-pink-500/30 bg-[#0F0A18]/80 backdrop-blur-md flex items-center justify-center text-pink-300 text-4xl shadow-[0_0_30px_rgba(244,114,182,0.25)]"
          >
            <FaCode />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.2, repeat: Infinity }}
            className="absolute bottom-12 right-4 w-20 h-20 rounded-full border border-pink-500/30 bg-[#0F0A18]/80 backdrop-blur-md flex items-center justify-center text-fuchsia-400 text-4xl shadow-[0_0_30px_rgba(217,70,239,0.25)]"
          >
            <FaFigma />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom stats */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl rounded-3xl border border-pink-500/20 bg-[#0F0A18]/80 backdrop-blur-xl px-8 py-6 shadow-[0_0_45px_rgba(255,79,168,0.12)]">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
              <FaFolderOpen />
            </div>
            <div>
              <div className="text-2xl font-bold">12+</div>
              <div className="text-sm text-gray-400">Projects</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400">
              <FaCode />
            </div>
            <div>
              <div className="text-2xl font-bold">5+</div>
              <div className="text-sm text-gray-400">Technologies</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
              ★
            </div>
            <div>
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm text-gray-400">Dedication</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400">
              <FaRocket />
            </div>
            <div>
              <div className="text-2xl font-bold">Always</div>
              <div className="text-sm text-gray-400">Learning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
