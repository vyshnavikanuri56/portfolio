import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e1b4b] text-white flex items-center px-6 py-20 overflow-hidden">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          {/* Small Intro */}
          <p className="text-cyan-400 uppercase tracking-[4px] mb-6 font-semibold">
            Frontend Developer
          </p>

          {/* Heading */}
          <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

            Hi, I'm{" "}

            <span className="text-cyan-400">
              Vyshnavi
            </span>

          </h1>

          {/* Description */}
          <p className="text-gray-300 text-xl leading-9 max-w-2xl mb-10">

            Frontend Developer & AI Graduate passionate about
            building modern, aesthetic, and responsive
            web applications using React and modern technologies.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6 mb-10">

            {/* View Projects */}
            <a
              href="#projects"
              className="bg-cyan-400 hover:bg-cyan-300 transition duration-300 text-black font-semibold px-8 py-4 rounded-2xl shadow-xl"
            >
              View Projects
            </a>

            {/* Resume */}
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:bg-white hover:text-black transition duration-300 px-8 py-4 rounded-2xl"
            >
              Resume
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6">

            {/* GitHub */}
            <a
              href="https://github.com/vyshnavikanuri56"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-cyan-400 hover:text-black transition duration-300 p-4 rounded-2xl text-2xl"
            >
              <FaGithub />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/vyshnavi-kanuri-073300265/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-cyan-400 hover:text-black transition duration-300 p-4 rounded-2xl text-2xl"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="relative flex justify-center">

          {/* Glow Effect */}
          <div className="absolute w-72 h-72 bg-cyan-500/30 blur-[120px] rounded-full"></div>

          {/* Profile Card */}
          <div className="relative bg-white/10 backdrop-blur-lg border border-white/10 rounded-[40px] p-8 shadow-2xl">

            <img
              src={profile}
              alt="Vyshnavi"
              className="relative w-[350px] h-[420px] object-cover rounded-[30px] border border-white/10 shadow-2xl hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;