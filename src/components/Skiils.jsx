import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaHtml5, FaJsSquare, FaNodeJs 
} from 'react-icons/fa';
import { 
  SiTailwindcss 
} from 'react-icons/si';
import { 
  FiSmartphone 
} from 'react-icons/fi';

const Skills = () => {
  const skills = [
    { name: 'React.js', icon: <FaReact className="text-sky-500" /> },
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-400" /> },
    { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-300" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-blue-400" /> },
    { name: 'Responsive Design', icon: <FiSmartphone className="text-white" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-green-400" /> },
  ];

  const handleMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 55;
    const rotateY = ((x - centerX) / centerX) * -55;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.07)`;
  };

  const handleMouseLeave = (cardRef) => {
  const card = cardRef.current;
  card.style.transition = "transform 0.4s ease";  
  card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';

  setTimeout(() => {
    card.style.transition = "";
  }, 400);
};

  return (
    <section
      id="skills"
      className="min-h-screen w-full flex flex-col text-gray-400 items-center pt-[14vw] pb-[6vw] px-6 sm:px-10 md:px-16"
    >
      <motion.h2
        className="text-5xl font-extrabold pb-16 tracking-tight text-center"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 100, duration: 1.1, delay: 0.3 }}
      >
        My Skills
      </motion.h2>

      <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-20  w-full max-w-5xl">
        {skills.map((skill, i) => {
          const cardRef = useRef(null);
          return (
            <motion.div
              key={skill.name}
              ref={cardRef}
              className="rounded-2xl px-5 py-9 flex bg-gradient-to-r from-zinc-900 to-indigo-900/50 flex-col items-center text-white shadow-xl backdrop-blur-md border border-transparent hover:shadow-violet-900/50 "
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.3, duration: 1.1 }}
              onMouseMove={(e) => handleMouseMove(e, cardRef)}
              onMouseLeave={() => handleMouseLeave(cardRef)}
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <div className="text-6xl mb-8 group cursor-pointer relative transition-transform duration-300">
                <div className="group-hover:rotate-[360deg] group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center tracking-wide">
                {skill.name}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;