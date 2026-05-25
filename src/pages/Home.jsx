import Hero from "../components/Hero";

import { FaReact, FaPython, FaBrain } from "react-icons/fa";

const Home = () => {
  return (
    <div className="bg-[#0f172a] text-white overflow-hidden">

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section
        id="about"
        className="bg-[#111827] py-28 px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            <p className="text-cyan-400 uppercase tracking-[4px] mb-4 font-semibold">
              About Me
            </p>

            <h2 className="text-5xl font-bold leading-tight mb-8">
              Creating modern &
              <span className="text-cyan-400">
                {" "}interactive
              </span>
              {" "}digital experiences
            </h2>

            <p className="text-gray-300 leading-9 text-lg mb-6">
              I'm Vyshnavi, a Frontend Developer and AI graduate
              passionate about building aesthetic,
              responsive, and user-friendly web applications.
            </p>

            <p className="text-gray-400 leading-8">
              I enjoy working with React, JavaScript,
              Tailwind CSS, and modern frontend technologies
              to create clean and engaging interfaces.
            </p>

          {/* Buttons */}
<div className="flex flex-col sm:flex-row gap-5 mt-10">

  {/* Explore Projects */}
  <a
    href="#projects"
    className="bg-cyan-400 hover:bg-cyan-300 transition duration-300 text-black font-semibold px-8 py-4 rounded-2xl shadow-lg text-center"
  >
    Explore Projects
  </a>

  {/* Contact Me */}
  <a
    href="#contact"
    className="border border-white/20 hover:bg-white hover:text-black transition duration-300 px-8 py-4 rounded-2xl text-center"
  >
    Contact Me
  </a>

</div>

          </div>

          {/* Right Cards */}
          <div className="grid gap-6">

            {/* Card */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-xl hover:-translate-y-3 hover:shadow-cyan-500/20 transition duration-300">

              <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                Frontend Development
              </h3>

              <p className="text-gray-300 leading-7">
                Building responsive and modern web applications
                using React, JavaScript, and Tailwind CSS.
              </p>

            </div>

            {/* Card */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-xl hover:-translate-y-3 hover:shadow-purple-500/20 transition duration-300">

              <h3 className="text-2xl font-bold mb-4 text-purple-400">
                Machine Learning
              </h3>

              <p className="text-gray-300 leading-7">
                Experience with Python, NLP,
                data preprocessing, and AI-based projects.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="bg-[#0f172a] text-white py-24 px-6"
      >

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">

            <p className="text-cyan-400 uppercase tracking-[4px] mb-4 font-semibold">
              My Skills
            </p>

            <h2 className="text-5xl font-bold mb-6">
              Technologies I Work With
            </h2>

            <p className="text-gray-400 text-lg">
              Modern technologies and tools I use for development.
            </p>

          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

            {[
              "React",
              "JavaScript",
              "Python",
              "Tailwind",
              "Machine Learning",
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-[#1e293b] p-8 rounded-3xl shadow-xl hover:-translate-y-3 hover:shadow-cyan-500/20 transition duration-300 text-center"
              >

              <h3 className="text-2xl font-bold text-cyan-400 mb-3">
  {skill}
</h3>

<p className="text-gray-400 text-sm leading-6">

  {skill === "React" &&
    "Building modern and responsive UI components."}

  {skill === "JavaScript" &&
    "Creating dynamic and interactive web experiences."}

  {skill === "Python" &&
    "Developing AI and backend applications efficiently."}

  {skill === "Tailwind" &&
    "Designing fast and modern responsive interfaces."}

  {skill === "Machine Learning" &&
    "Building intelligent prediction and NLP systems."}

</p>

              </div>
            ))}

          </div>

        </div>

      </section>

     {/* Projects Section */}
<section
  id="projects"
  className="bg-[#111827] text-white py-28 px-6"
>

  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-20">

      <p className="text-cyan-400 uppercase tracking-[4px] mb-4 font-semibold">
        My Projects
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Featured Projects
      </h2>

      <p className="text-gray-400 text-lg max-w-2xl mx-auto">
        Some projects I've built using React,
        Machine Learning, and modern technologies.
      </p>

    </div>
{/* Projects Grid */}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

  {/* Project 1 */}
  <div className="group bg-[#1e293b] rounded-3xl overflow-hidden border border-white/10 shadow-xl hover:-translate-y-3 hover:shadow-cyan-500/20 transition duration-500">

    {/* Image */}
    <div className="overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
        alt="dashboard"
        className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
      />

    </div>

    {/* Content */}
    <div className="p-8">

      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-cyan-500/20 mb-6">
        <FaReact className="text-4xl text-cyan-400" />
      </div>

      <h3 className="text-2xl font-bold mb-4">
        React Hooks Dashboard
      </h3>

      <p className="text-gray-300 leading-7 mb-6">
        Interactive dashboard built using React Hooks,
        reusable components and Tailwind CSS.
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-3 mb-8">

        <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-xl text-sm">
          React
        </span>

        <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-xl text-sm">
          Tailwind
        </span>

        <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-xl text-sm">
          Hooks
        </span>

      </div>

      <a
        href="https://github.com/vyshnavikanuri56"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-cyan-400 hover:bg-cyan-300 transition text-black font-semibold px-6 py-3 rounded-2xl inline-block"
      >
        View Project
      </a>

    </div>

  </div>

  {/* Project 2 */}
  <div className="group bg-[#1e293b] rounded-3xl overflow-hidden border border-white/10 shadow-xl hover:-translate-y-3 hover:shadow-green-500/20 transition duration-500">

    {/* Image */}
    <div className="overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
        alt="fake news detection"
        className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
      />

    </div>

    {/* Content */}
    <div className="p-8">

      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-500/20 mb-6">
        <FaPython className="text-4xl text-green-400" />
      </div>

      <h3 className="text-2xl font-bold mb-4">
        Fake News Detection Using NLP
      </h3>

      <p className="text-gray-300 leading-7 mb-6">
        NLP-based fake news detection project using
        machine learning and text classification techniques.
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-3 mb-8">

        <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm">
          Python
        </span>

        <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm">
          NLP
        </span>

        <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm">
          ML
        </span>

      </div>

      <a
        href="https://github.com/vyshnavikanuri56/Fake-News-Detection-Using-NLP"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-400 hover:bg-green-300 transition text-black font-semibold px-6 py-3 rounded-2xl inline-block"
      >
        View Project
      </a>

    </div>

  </div>

  {/* Project 3 */}
  <div className="group bg-[#1e293b] rounded-3xl overflow-hidden border border-white/10 shadow-xl hover:-translate-y-3 hover:shadow-pink-500/20 transition duration-500">

    {/* Image */}
    <div className="overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
        alt="review classification"
        className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
      />

    </div>

    {/* Content */}
    <div className="p-8">

      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-pink-500/20 mb-6">
        <FaBrain className="text-4xl text-pink-400" />
      </div>

      <h3 className="text-2xl font-bold mb-4">
        Online Review Classification
      </h3>

      <p className="text-gray-300 leading-7 mb-6">
        Machine learning project for classifying
        online reviews using NLP techniques.
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-3 mb-8">

        <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-xl text-sm">
          NLP
        </span>

        <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-xl text-sm">
          Python
        </span>

        <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-xl text-sm">
          Classification
        </span>

      </div>

      <a
        href="https://github.com/vyshnavikanuri56/online-review-classification"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-pink-400 hover:bg-pink-300 transition text-black font-semibold px-6 py-3 rounded-2xl inline-block"
      >
        View Project
      </a>

    </div>

  </div>

</div>
</div>

</section>

     {/* Contact Section */}
<section
  id="contact"
  className="bg-[#0f172a] text-white py-28 px-6"
>

  <div className="max-w-5xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-16">

      <p className="text-cyan-400 uppercase tracking-[4px] mb-4 font-semibold">
        Contact Me
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Let's Connect
      </h2>

      <p className="text-gray-400 text-lg">
        Feel free to connect with me through LinkedIn,
        GitHub, or email.
      </p>

    </div>

    {/* Contact Box */}
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">

      {/* Contact Info */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Email */}
        <div className="bg-[#1e293b] rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-300">

          <h3 className="text-2xl font-bold text-cyan-400 mb-4">
            Email
          </h3>

          <p className="text-gray-300 break-all">
            kanuri.vyshnavi123@gmail.com
          </p>

        </div>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/vyshnavi-kanuri-073300265/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1e293b] rounded-3xl p-8 text-center hover:-translate-y-2 hover:bg-cyan-400 hover:text-black transition duration-300"
        >

          <h3 className="text-2xl font-bold mb-4">
            LinkedIn
          </h3>

          <p>
            Connect with me
          </p>

        </a>

        {/* GitHub */}
        <a
          href="https://github.com/vyshnavikanuri56"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1e293b] rounded-3xl p-8 text-center hover:-translate-y-2 hover:bg-purple-400 hover:text-black transition duration-300"
        >

          <h3 className="text-2xl font-bold mb-4">
            GitHub
          </h3>

          <p>
            View my projects
          </p>

        </a>

      </div>

    </div>

  </div>

</section>
    </div>
  );
};

export default Home;