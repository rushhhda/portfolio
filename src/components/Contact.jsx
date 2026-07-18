import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";
import resume from "../assets/Resume.pdf";

export default function Contact() {
  return (
    <section id="contact" className="relative py-36 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 w-80 h-80 rounded-full bg-pink-500/20 blur-[180px]" />
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-fuchsia-500/20 blur-[200px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-pink-500 font-semibold">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Let's Work Together
          </h2>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-24">
          {/* Email */}

          <motion.a
            href="mailto:rushdasajid0210@gmail.com"
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8 }}
            className="group rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center text-3xl text-pink-500 group-hover:rotate-12 transition">
              <FaEnvelope />
            </div>

            <h3 className="text-3xl font-bold mt-8">Email</h3>

            <p className="text-gray-400 mt-4 break-all">
              rushdasajid0210@gmail.com
            </p>
          </motion.a>

          {/* Social */}

          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-8"
          >
            <h3 className="text-3xl font-bold">Find Me Online</h3>

            <p className="text-gray-400 mt-4">
              Feel free to explore my work and connect with me.
            </p>

            <div className="flex gap-6 mt-10">
              <a
                href="https://github.com/rushhhda"
                target="_blank"
                rel="noreferrer"
                className="text-4xl hover:text-pink-500 hover:scale-110 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/rushdasajid0210"
                target="_blank"
                rel="noreferrer"
                className="text-4xl hover:text-pink-500 hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-6 mt-20"
        >
          <a
            href="mailto:rushdasajid0210@gmail.com"
            className="group px-8 py-4 rounded-full bg-pink-500 hover:bg-pink-600 transition flex items-center gap-3"
          >
            Email Me
            <FaArrowRight className="group-hover:translate-x-1 transition" />
          </a>

          <a
            href={resume}
            className="px-8 py-4 rounded-full border border-pink-500/30 hover:bg-pink-500/10 transition"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
