import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/logo.png";

const Navbar = () => {
  const links = ["About", "Skills", "Projects", "Contact"];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-pink-500/10 bg-[#08030f]/55 backdrop-blur-2xl"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-12 w-auto" />

        {/* Links */}
        <ul className="hidden md:flex items-center gap-10 text-gray-300">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="relative text-gray-300 transition duration-300 hover:text-pink-400 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all hover:after:w-full"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Socials */}
        <div className="flex items-center gap-4 text-xl">
          <a
            href="https://github.com/"
            target="_blank"
            className="text-gray-300 transition duration-300 hover:scale-110 hover:text-pink-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
