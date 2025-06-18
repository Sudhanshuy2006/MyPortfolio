import React, { useState } from "react";
import { motion } from "framer-motion";

const cardVariants = {
  initial: {
    scale: 1,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  },
  hover: {
    scale: 1.04,
    boxShadow:
      "0px 20px 40px rgba(255, 0, 255, 0.3), 0px 8px 20px rgba(0, 0, 0, 0.4)",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const projects = [
  {
    title: "Portfolio",
    description:
      "Animated portfolio using React.js, Tailwind CSS, React Router DOM and Framer Motion. Fully responsive and interactive design.",
    image:
      "https://media.istockphoto.com/id/1362469170/vector/back-view-of-the-young-man-working-on-computer-late-night-at-home-vector.jpg?s=612x612&w=0&k=20&c=erG8NDE5W21WRAKApCmvJBxYfMkxFywDbjZAYPAOzdw=",
    color: "from-[#1f1f2f] via-[#2e2e40] to-[#0a0a1a]",
  },
  {
    title: "Ochi.Design",
    description:
      "Ochi Design clone using React.js, Framer Motion, and Locomotive Scroll. It includes stylish scroll animations and glassmorphic design.",
    image:
      "https://imgs.search.brave.com/KvrSnedCEb1QoyYHghkNA4StgVYGA6Y9a2gnY0rRH74/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuYXd3d2FyZHMu/Y29tL2F3YXJkcy9n/YWxsZXJ5LzIwMjIv/MDkvb2NoaS1pbnRl/cmlvci1pbWFnZTAz/LmpwZw",
    color: "from-zinc-800",
  },
  {
    title: "Cynthia Ugwu",
    description:
      "A modern portfolio website clone built with JavaScript, GSAP, Locomotive, and Framer Motion. Features smooth animations, creative transitions, and a high-end UI inspired by Cynthia Ugwu's signature style.",
    image:
      "https://imgs.search.brave.com/Q4WhcYCP42qTbnD0tfH0rymquL7aqtte8wwKq4J9ltI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MzVhMmYyYzcxZWEz/MzBjMzNiMGI5MGIv/NjQ2OGYxOGE1NDQz/MzUwZmY1NDJmYzg3/X3d3dy5jeW50aGlh/dWd3dS5jb21fKERl/c2t0b3AlMjBTY3Jl/ZW5zaG90cykud2Vi/cA",
    color: "from-zinc-800",
  },
  {
    title: "Gemini",
    description:
      "Built using React.js, Tailwind CSS, and Framer Motion. This project replicates Gemini's clean UI with modern, responsive layout and smooth animations.",
    image:
      "https://imgs.search.brave.com/Qh7lfLT0N-rsuwWXZopK6vx17U8wL-OXm004T72f6LQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2dI/ZkJKNkZCSEtuTGJX/MzZoRUR2Z1YucG5n",
    color: "from-[#1f1f2f] via-[#2e2e40] to-[#0a0a1a]",
  },
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="projects"
      className="min-h-screen w-full flex flex-col text-gray-400 items-center pt-[7vw] pb-14 px-6 sm:px-10 md:px-16"
    >
      <motion.h2
        className="text-5xl font-extrabold mb-20 tracking-tight text-center"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          type: "spring",
          stiffness: 100,
          duration: 1.1,
          delay: 0.3,
        }}
      >
        Project Showcase
      </motion.h2>

      <div className="w-full flex flex-wrap justify-center gap-16">
        {projects.map((project, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={index}
              className={`max-w-[400px] sm:max-w-[450px] md:max-w-[550px] lg:max-w-[600px] rounded-3xl overflow-hidden bg-gradient-to-br ${project.color}`}
              variants={cardVariants}
              animate={isActive ? "hover" : "initial"}
              whileHover="hover"
              onTouchStart={() => setActiveIndex(index)}
              onTouchEnd={() => setActiveIndex(null)}
               initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                duration: 1.1,
                delay: 0.3,
              }}
            >
              <div className="relative overflow-hidden h-56 sm:h-64 md:h-72 lg:h-72 xl:h-72">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-xl">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="p-5 min-h-[120px] flex items-center">
                <p className="text-gray-200 text-base leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
