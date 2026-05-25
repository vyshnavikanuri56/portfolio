const About = () => {
  return (
    <section
      id="about"
      className="bg-[#111827] text-white py-28 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>

          <p className="text-cyan-400 uppercase tracking-[4px] mb-4 font-semibold">
            About Me
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-8">
            Crafting modern &
            <span className="text-cyan-400">
              {" "}beautiful
            </span>
            {" "}web experiences
          </h2>

          <p className="text-gray-300 leading-9 text-lg">
            Passionate Frontend Developer and AI graduate
            focused on building aesthetic and responsive
            web applications using React and Tailwind CSS.
          </p>

        </div>

        {/* Right */}
        <div className="grid gap-6">

          <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-cyan-500/20 transition duration-300">
            <h3 className="text-2xl font-bold mb-3 text-cyan-400">
              Frontend Development
            </h3>

            <p className="text-gray-300">
              Building modern UI using React,
              JavaScript and Tailwind CSS.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-purple-500/20 transition duration-300">
            <h3 className="text-2xl font-bold mb-3 text-purple-400">
              Machine Learning
            </h3>

            <p className="text-gray-300">
              Experience with Python, NLP,
              and AI-based applications.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;