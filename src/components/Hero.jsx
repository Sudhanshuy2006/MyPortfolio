import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

function Hero() {
 
   
  return (
    <div className="text-center px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
      <motion.h1
         initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.1,
          delay: 0.2,
          type: "spring",
          stiffness:100
         }}
        className="text-5xl sm:text-5xl md:text-5xl py-10 lg:text-6xl font-extrabold "
      >
        <span className="text-gray-400">
   Personal Profile
  </span>
      </motion.h1>

      <motion.div
       initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.1,
          delay: 0.2,
          type: "spring",
          stiffness:100
         }}
        className="  backdrop-blur-sm  border-violet-900/40 shadow-2xl rounded-xl mx-auto p-5 sm:p-6 md:p-8 max-w-[90%] sm:max-w-3xl lg:max-w-2xl text-left  shadow-violet-800/50"
      >
        <p className="text-sm sm:text-base md:text-lg text-zinc-400  font-medium leading-relaxed">
          Hi, I'm <span className="text-violet-500  font-semibold">Sudhanshu Yadav</span>, a dedicated and creative{" "}
          <span className="text-orange-600">Front-End Developer</span> with a strong eye for clean design and smooth user
          experiences. I specialize in building fast, responsive, and accessible web interfaces using technologies like{" "}
          <span className="text-yellow-500">HTML, CSS, JavaScript, React.js, and Tailwind CSS</span>.
          <br />
          <br />
          My approach to development blends aesthetics with functionality. I believe every pixel matters, and I strive
          to write clean, maintainable code that brings designs to life with precision and style.
          <br />
          <br />
          Whether it’s a personal project or a client-focused website, my goal is always the same: deliver modern,
          high-performance web apps that leave a lasting impression. I'm always learning, experimenting, and pushing
          boundaries — because in tech, standing still is going backwards.
        </p>
      </motion.div>
    </div>
  );
}

export default Hero;
