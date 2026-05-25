
import {
  FaReact,
  FaPython,
  FaBrain
} from "react-icons/fa";const Projects = () => {
  
  const projectData = [
    {
      title: "React Hooks Dashboard",
      description: "Dashboard using React Hooks and routing.",
    },

    {
      title: "Soil Yield Prediction",
      description: "Machine learning project for crop prediction.",
    },

    {
      title: "Review Classification",
      description: "NLP project for sentiment analysis.",
    },
  ];

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-5xl font-bold text-center mb-10">
        My Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold mb-4">
              {project.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {project.description}
            </p>

            <button className="bg-gray-900 text-white px-4 py-2 rounded-lg">
              View Project
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;