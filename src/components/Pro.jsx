import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Code, Calendar, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI JobConnect",
    description: "A collaborative workspace platform designed for modern teams. It enables real-time updates, seamless team collaboration, and efficient project tracking. With features like task management, activity feeds, and advanced reporting, it ensures transparency and productivity across teams. Built with a focus on scalability, performance, and user experience, this platform simplifies coordination and helps teams achieve their goals faster.",
    image: "https://t3.ftcdn.net/jpg/13/83/45/04/240_F_1383450456_8TUA0does1sr0DogYDFcPR5ZRZZ0b71b.jpg",
    tech: ["React", "java", "spring boot" , "openAI api" ,"Tailwind css", ],
    github: "/",
    live: "/",
    status: "In Progress",
    featured: true,
  },
  {
    id: 2,
    title: "Portfolio",
    description: "A modern and interactive portfolio showcasing my projects, skills, and contact details with smooth animations and responsive design.",
    image: "https://t4.ftcdn.net/jpg/12/65/72/31/240_F_1265723157_qOr3NotivqJo6a4PWP2W1N7w2vc0IWzM.jpg",
    tech: ["React js", "tailwind css", "locomotive", "framer motion"],
    github: "https://github.com/Sudhanshuy2006/MyPersonalPortfolio",
    live: "/",
    status: "Completed",
    featured: true,
  },
  {
    id: 3,
    title: "3D solar ",
    description: "An interactive 3D Solar System simulation with smooth animations, realistic planet orbits, and immersive user experience.",
    image: "https://t4.ftcdn.net/jpg/15/19/66/33/240_F_1519663393_nNpBjlLEt72eqTGii3tpBdxlvVkp5NVk.jpg",
    tech: ["React js", "three js", "Socket.io", "Tailwindcss" ],
    github: "https://github.com/Sudhanshuy2006/3DSOLARSYSTEM",
    live: "https://3-dsolarsystem-six.vercel.app/",
    status: "Completed",
    featured: false,
  },
  {
    id: 4,
    title: "Ochi-Design-Clone",
    description: "Modern portfolio with smooth animations, responsive design, and optimized performance. Showcases projects with elegant transitions and user experience.",
    image: "https://imgs.search.brave.com/NNyUCZ6HHX0wMD5f_VqxDfjz7lig7MC9W2vigZclmks/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y3NzZGVzaWduYXdh/cmRzLmNvbS9jZGFz/aXRlcy8yMDIyLzIw/MjIwNi8yMDIyMDYw/NzEzMjUyOC5qcGc",
    tech: ["Js", "Gsap", "Locomotive", "Css"],
    github: "https://github.com/Sudhanshuy2006/Ochi-Design-Clone",
    live: "https://your-portfolio.vercel.app",
    status: "Completed",
    featured: false,
  },
];

const ProjectCard = ({ project, index, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      id="projects"
      className="group relative bg-gradient-to-br from-slate-800 via-gray-900 to-slate-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer border border-zinc-700 backdrop-blur-sm"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          delay: index * 0.1,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
        transition: { duration: 0.3 },
      }}
      viewport={{ once: true }}
      onClick={onClick}
    >
     

      {/* Status Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm ${
            project.status === "Completed"
              ? "bg-emerald-500/90 text-white"
              : "bg-blue-500/90 text-white"
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Image Container */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Calendar className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-medium">{project.year}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
            {project.title}
          </h3>
        </div>

        <p className="text-gray-300 text-sm sm:text-base mb-6 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-gradient-to-r from-zinc-500 to-zinc-600 text-white text-xs font-semibold rounded-lg border border-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-3 py-1 bg-zinc-600 text-gray-200 text-xs font-semibold rounded-lg">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4 mr-2" />
              <span className="text-sm">Code</span>
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200 font-medium"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              <span className="text-sm">Live Demo</span>
            </a>
          </div>
          <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(20px)",
      }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
          transition: { type: "spring", damping: 25, stiffness: 300 },
        }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="absolute bottom-6 left-6 flex gap-3">
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm ${
                project.status === "Completed"
                  ? "bg-emerald-500/90 text-white"
                  : "bg-blue-500/90 text-white"
              }`}
            >
              {project.status}
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-semibold">
              {project.year}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto max-h-96">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-0">
              {project.title}
            </h2>
            {project.featured && (
              <span className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold rounded-full">
                ⭐ Featured Project
              </span>
            )}
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {project.description}
          </p>

          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Code className="w-6 h-6 mr-3 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">
                Technologies Used
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {project.tech.map((tech) => (
                <div
                  key={tech}
                  className="p-4 bg-gradient-to-r from-zinc-500 to-zinc-600 border border-zinc-400 rounded-xl text-center hover:shadow-md transition-shadow"
                >
                  <span className="text-white font-semibold">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              <Github className="w-6 h-6 mr-3" />
              View Source Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              <ExternalLink className="w-6 h-6 mr-3" />
              View Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-800 via-gray-900 to-slate-900 border-t-4 border-slate-800 min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 l -60 0 l 0 -60 z' fill='none' stroke='%23ffffff' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl sm:text-5xl lg:text-6xl font-black text-gray-900 bg-gradient-to-br from-cyan-500 via-blue-800 to-indigo-700 bg-clip-text text-transparent block mb-6"
            
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Discover my latest work showcasing innovative solutions, modern technologies, and exceptional user experiences
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
          layout
        >
          <AnimatePresence mode="sync">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  onClick={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More Button */}
        {projects.length > 6 && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {showAll ? "Show Less" : `Show All Projects (${projects.length})`}
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;