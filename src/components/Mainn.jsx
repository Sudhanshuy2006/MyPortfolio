import { motion } from "motion/react";
import React from "react";

function Mainn() {
  return (
    <section
      className="h-screen 
  flex xl:flex-row flex-col-reverse items-center justify-between 
  lg:px-24 px-10 relative overflow-hidden
 
  before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_30%_20%,rgba(75,0,130,0.2),transparent_80%),radial-gradient(circle_at_70%_80%,rgba(54,12,84,0.15),transparent_80%)]
  before:blur-md before:opacity-40 before:pointer-events-none "
    >
      {/* left section */}

      <div className="text-center px-4 sm:px-6 lg:px-8 py-20 sm:py-20 font-poppins">
        <div className="max-w-4xl mx-auto text-left z-40">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              delay: 1.2,
              stiffness: 40,
              damping: 20,
              duration: 1.2,
            }}
            className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tighter tracking-tight mb-1"
          >
            Hello
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              delay: 1.3,
              stiffness: 40,
              damping: 20,
              duration: 1.2,
            }}
            className="
   block text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tighter tracking-tight mb-2
    bg-gradient-to-r  from-zinc-200 via-zinc-400 to-zinc-600
    bg-clip-text text-transparent
    drop-shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_rgba(75,0,130,0.5)]
    transition-shadow transform duration-300 ease-in-out
    hover:drop-shadow-[0_4px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(75,0,130,0.7)]
    hover:scale-105

  "
          >
            i'm Sudhanshu
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              delay: 1.3,
              stiffness: 40,
              damping: 20,
              duration: 1.2,
            }}
            className="text-md sm:text-base md:text-xl text-zinc-400  font-medium max-w-xl mt-0.5"
          >
            I craft high-performance websites and web apps with clean,
            maintainable code. Through precise execution and clear
            communication, I deliver scalable, production-ready solutions.
          </motion.p>
        </div>
      </div>

      {/* right bar animate */}
      
    </section>
    
  );
}

export default Mainn;
