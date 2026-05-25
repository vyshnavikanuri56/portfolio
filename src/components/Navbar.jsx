import resume from "../assets/resume.pdf";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-[#0f172a]/70 border-b border-white/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Vyshnavi Kanuri
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-10 text-gray-300 font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Resume Button */}
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-400 hover:bg-cyan-300 transition duration-300 text-black font-semibold px-6 py-3 rounded-2xl shadow-lg"
        >
          Resume
        </a>

      </div>

    </nav>
  );
};

export default Navbar;