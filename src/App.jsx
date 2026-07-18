import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="relative overflow-x-hidden bg-[#05010A] text-white">
      {/* Pink Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/20 blur-[180px] rounded-full -z-10" />

      {/* Purple Glow */}
      <div className="absolute top-[700px] right-0 w-[500px] h-[500px] bg-fuchsia-700/20 blur-[180px] rounded-full -z-10" />

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Contact />
    </div>
  );
}

export default App;
