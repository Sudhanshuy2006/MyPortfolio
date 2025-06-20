import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Portfolio",
    description:
      "Animated portfolio using React.js, Tailwind CSS, React Router DOM and Framer Motion. Fully responsive and interactive design.",
    image:
      "https://imgs.search.brave.com/WAvypZENIQTb2pe3sgimh1c9WzFoDTA41odgLYpHpvI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2Z0/SmhYZW5jU25mcnFM/U2RDVGQ0bm0uanBn",
    color: "from-zinc-900 to-indigo-900/50",
    icon: "https://cdn-icons-png.flaticon.com/128/4140/4140048.png",
  },
  {
    title: "Ochi.Design",
    description:
      "Ochi Design clone using React.js, Framer Motion, and Locomotive Scroll. Stylish scroll animations and glassmorphic design.",
    image:
      "https://imgs.search.brave.com/KvrSnedCEb1QoyYHghkNA4StgVYGA6Y9a2gnY0rRH74/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuYXd3d2FyZHMu/Y29tL2F3YXJkcy9n/YWxsZXJ5LzIwMjIv/MDkvb2NoaS1pbnRl/cmlvci1pbWFnZTAz/LmpwZw",
    color: "from-zinc-900 to-indigo-900/50",
    icon: "https://cdn-icons-png.flaticon.com/128/3940/3940403.png",
  },
  {
    title: "Cynthia Ugwu",
    description:
      "A portfolio website clone using JavaScript, GSAP, Locomotive, and Framer Motion. Smooth animations and transitions.",
    image:
      "https://imgs.search.brave.com/Q4WhcYCP42qTbnD0tfH0rymquL7aqtte8wwKq4J9ltI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MzVhMmYyYzcxZWEz/MzBjMzNiMGI5MGIv/NjQ2OGYxOGE1NDQz/MzUwZmY1NDJmYzg3/X3d3dy5jeW50aGlh/dWd3dS5jb21fKERl/c2t0b3AlMjBTY3Jl/ZW5zaG90cykud2Vi/cA",
    color: "from-zinc-900 to-indigo-900/50",
    icon: "https://cdn-icons-png.flaticon.com/128/9280/9280383.png",
  },
  {
    title: "Gemini UI",
    description:
      "Built with React, Tailwind, Framer Motion. Responsive design with sleek transitions inspired by Gemini's UI.",
    image:
      "https://imgs.search.brave.com/N05H3-glDasHPi3d-kMn4vSAh4MKcByCt-m7cyEgV_8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9haS5n/b29nbGUuZGV2L3N0/YXRpYy9pbWFnZXMv/bGFuZGluZy9nZW1p/bmktc3RhcnQtYnVp/bGRpbmctY2FyZC1h/aS5zdmc",
    color: "from-zinc-900 to-indigo-900/50",
    icon: "https://cdn-icons-png.flaticon.com/128/10102/10102436.png",
  },
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const cardRef = useRef(null);

  const handleMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 50;
    const rotateY = ((x - centerX) / centerX) * -50;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.07)`;
  };

  const handleMouseLeave = (cardRef) => {
    const card = cardRef.current;
    card.style.transition = "transform 0.4s ease";
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    setTimeout(() => {
      card.style.transition = "";
    }, 400);
  };

  return (
    <section
      id="projects"
      className="min-h-screen w-full py-16 px-6 sm:px-10 md:px-16 flex flex-col items-center bg-transparent"
    >
      <motion.h2
        className="text-zinc-400 text-4xl sm:text-5xl font-bold mb-16 text-center"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 100, duration: 1.1, delay: 0.3 }}
      >
        Project Showcase
      </motion.h2>

      <div className="flex flex-col gap-10 items-center w-full max-w-4xl">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            onClick={() => {
              setActiveIndex(index);
              setTimeout(() => {
                if (cardRef.current) {
                  cardRef.current.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }, 200);
            }}
            whileHover={{ scale: 1.07 }}
             initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 100, duration: 200, }}
            whileTap={{ scale: 1.3 }}
            className={`w-full cursor-pointer flex flex-col overflow-hidden sm:flex-row font-sans text-base items-center gap-4 p-7 sm:p-5 text-left inset-0 tracking-tighter rounded-2xl shadow-lg bg-gradient-to-br ${project.color}  hover:shadow-violet-900/50
 ${
              activeIndex === index ? "scale-[1.02] ring-4 ring-indigo-900/50" : ""
            }`}
          >
            <img
              src={project.icon}
              alt={project.title}
              title={project.title}
              className="w-14 h-14 object-contain cursor-pointer"
              loading="lazy"
            />
            <div className="text-center sm:text-left">
              <h3 className="text-yellow-600 text-2xl sm:text-3xl font-sans font-semibold">
                {project.title}
              </h3>
              <p className="text-zinc-600 text-sm mt-1">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeIndex !== null && (
          <motion.div
            ref={cardRef}
            key={activeIndex}
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: -60 }}
            transition={{ type: "spring", stiffness: 100, duration: 0.8, delay: 0.2 }}
            onMouseMove={(e) => handleMouseMove(e, cardRef)}
            onMouseLeave={() => handleMouseLeave(cardRef)}
className="mt-20 w-full max-w-4xl rounded-2xl overflow-hidden bg-center bg-cover   shadow-[0_10px_15px_-3px_rgba(91,33,182,0.5)]

"
          >
            <div className="h-72 relative overflow-hidden">
              <img
                src={projects[activeIndex].image}
                alt={projects[activeIndex].title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 flex items-end sm:p-1 p-2">
                <h3 className="text-3xl font-bold text-zinc-500 drop-shadow-lg">
                  {projects[activeIndex].title}
                </h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-500 text-md tracking-tighter">
                {projects[activeIndex].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;