import { motion } from "framer-motion";
import React from "react";
import Lottie from "lottie-react";
import coderAnimation from "../assets/coder.json";

function Mainn() {
  return (
    <section
      className="min-h-screen flex flex-col-reverse xl:flex-row items-center justify-center
  px-4 sm:px-8 md:px-12 lg:px-20 relative overflow-hidden
  before:blur-md before:opacity-40 before:pointer-events-none"
    >
      {/* Left Section */}
      <div className="w-full xl:w-1/2 flex flex-col justify-center font-poppins z-40 py-10 sm:py-16 xl:py-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.87, 0, 0.13, 1],
            }}
            className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tighter tracking-tight  
            bg-gradient-to-r from-indigo-600 via-indigo-700 bg-clip-text text-transparent animate-glow
            drop-shadow-[0_0_5px_rgba(13,87,25,0.6)]"
          >
            Hello
          </motion.h1>

          <motion.span
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.87, 0, 0.13, 1],
            }}
            className="block text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tighter tracking-tight mt-1 
              bg-gradient-to-r from-zinc-400 via-zinc-500 to-zinc-800
              bg-clip-text text-transparent
              drop-shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_rgba(75,0,130,0.5)]
              transition-shadow duration-300 ease-in-out
              hover:drop-shadow-[0_4px_6px_rgba(0,0,0,0.5),0_4px_8px_rgba(75,0,130,0.7)]
              hover:scale-105"
          >
            I'm Sudhanshu
          </motion.span>

          <motion.p
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.87, 0, 0.13, 1],
            }}
            className="text-md sm:text-base md:text-xl text-zinc-400 font-sans leading-1 tracking-tighter  max-w-xl mt-2"
          >
            I craft <span className="text-indigo-600 font-semibold">high-performance</span> websites and web apps with 
  <span className="text-zinc-500 font-semibold"> clean</span>, 
  <span className="text-zinc-500 font-semibold"> maintainable</span> code. Through 
  <span className="text-zinc-500 font-semibold"> precise execution</span> and 
  <span className="text-zinc-500 font-semibold"> clear communication</span>, I deliver 
  <span className="text-zinc-500 font-semibold"> scalable</span>, 
  <span className="text-zinc-500 font-semibold"> production-ready </span>  solutions.
          </motion.p>
          <motion.div    initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }} className="mt-2">
            <motion.a
           
              href="/public/Sudhanshu-Yadav-Resume-(2006).pdf"
              download
              className="inline-block px-6 py-3 bg-gradient-to-r from-zinc-900 to-indigo-900/50 
        text-zinc-300 text-sm sm:text-base md:text-lg font-semibold rounded-xl shadow-lg
        hover:scale-110 hover:shadow-violet-900/50 ring-indigo-900 ring-1 transition-transform duration-300 ease-in-out"
            >
              View Resume
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Right Section  */}
      <div className="w-full xl:w-1/2 flex justify-center items-center z-40 py-10 sm:py-16 xl:py-0">
        <div className="w-[400px] sm:w-[500px] md:w-[500px] lg:w-[550px] xl:w-[600px]">
          <Lottie animationData={coderAnimation} loop={true} />
        </div>
      </div>
    </section>
  );
}

export default Mainn;