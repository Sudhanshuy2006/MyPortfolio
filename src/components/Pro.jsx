import React from "react";
import { motion } from "framer-motion";

const cardVariants = {
  initial: {
    scale: 1,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  },
  hover: {
    scale: 1.06,
    boxShadow:
      "0px 20px 40px rgba(255, 0, 255, 0.3), 0px 8px 20px rgba(0, 0, 0, 0.4)",
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const projects = [
  {
    title: "Cynthia Ugwu ",
    description:
      "Cynthia Ugwu   A modern portfolio website clone built with JavaScript ,gsap ,locomotive  and Framer Motion, featuring smooth animations, interactive transitions, and a high-end creative UI inspired by Cynthia Ugwus signature style.",
    image:
      "https://imgs.search.brave.com/Ijl0yluN_7j7i7xUWU8q-eOWRjN5BPhIvDO78jrWw4Y/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MzVhMmYyYzcxZWEz/MzBjMzNiMGI5MGIv/NjQ2OGYxOGE1NDQz/MzUwZmY1NDJmYzg3/X3d3dy5jeW50aGlh/dWd3dS5jb21fKERl/c2t0b3AlMjBTY3Jl/ZW5zaG90cykud2Vi/cA",
    color: "from-zinc-800 ",
  },
  {
    title: "Gemini ",
    description:
      "Gemini AI  – Built using React.js and Framer Motion and Tailwind css this project replicates the clean UI of Gemini with smooth animations, responsive design, and a modern, minimal look..",
    image:
      "https://imgs.search.brave.com/Qh7lfLT0N-rsuwWXZopK6vx17U8wL-OXm004T72f6LQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2dI/ZkJKNkZCSEtuTGJX/MzZoRUR2Z1YucG5n",
    color: "from-[#1f1f2f] via-[#2e2e40] to-[#0a0a1a]",
  },
  {
    title: "Ochi.Desgin ",
    description:
      "Ochi Design  with React.js, Framer Motion & Locomotive Scroll – featuring smooth animations and glassmorphic UI.",
    image:
      "https://imgs.search.brave.com/KvrSnedCEb1QoyYHghkNA4StgVYGA6Y9a2gnY0rRH74/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuYXd3d2FyZHMu/Y29tL2F3YXJkcy9n/YWxsZXJ5LzIwMjIv/MDkvb2NoaS1pbnRl/cmlvci1pbWFnZTAz/LmpwZw",
    color: "from-zinc-800 ",
  },
  {
    title: "Portfolio",
    description:
      "Animated portfolio powered by Framer Motion, React js and Tailwind css,router dom.",
    image:
      "https://imgs.search.brave.com/jKHCO1oiGHsf4grsT4QBrD6U1R7HkT7TYH192AvOqg0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS12ZWN0b3Iv/YmxhY2stcHVycGxl/LWRpc3BsYXktd2Vi/LXBhZ2UtdGhhdC1z/YXlzLWxnXzEyNTk2/NC0xNDYyLmpwZz9z/ZW10PWFpc19oeWJy/aWQmdz03NDA",
    color: "from-black via-purple-800 to-fuchsia-700",
  },
];

const Projects = () => {
  return (
    <section
        id="projects"
      className="min-h-screen w-full flex flex-col text-gray-400 items-center pt-[10vw] pb-14 px-6 sm:px-10 md:px-16 "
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

      <div className="relative w-full pt-6 overflow-hidden">
        <motion.div
          className="flex gap-10"
          initial={{x:"0%"}}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...projects, ...projects,...projects,...projects].map((project, index) => (
            <motion.div
              key={index}
              className={`min-w-[300px] sm:min-w-[400px] md:min-w-[480px] lg:min-w-[500px] rounded-3xl overflow-hidden bg-gradient-to-br ${project.color}`}
              variants={cardVariants}
              whileHover="hover"
              
            >
              <div className="relative overflow-hidden h-56 sm:h-64 md:h-72 lg:h-72 xl:h-72">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute  inset-0 bg-black/40 flex items-end p-4">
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
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
