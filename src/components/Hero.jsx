import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PolishedHero = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const inspirationalQuotes = [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "Creative Problem Solver",
    "Digital Craftsman",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const HolographicText = ({ text, isActive }) => (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: isActive ? 1 : 0,
        y: isActive ? 0 : 10,
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <span className="text-xl sm:text-2xl md:text-3xl font-medium bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent text-center">
        {text}
      </span>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-gray-900 to-slate-900  border-t-4 border-slate-800 relative overflow-hidden">
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 l -60 0 l 0 -60 z' fill='none' stroke='%23ffffff' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
        }}
      />

      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-12">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main Title */}
          <motion.div className="mb-8">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-700 bg-clip-text text-transparent block">
                DIGITAL
              </span>
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent block">
                EXPERIENCES
              </span>
            </motion.h1>

            {/* Animated role */}
            <div className="relative h-12 sm:h-16 mb-8">
              {inspirationalQuotes.map((quote, index) => (
                <HolographicText
                  key={quote}
                  text={quote}
                  isActive={currentQuote === index}
                />
              ))}
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
              {/* Subtle border glow */}
              <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/50 via-transparent to-blue-500/50 rounded-3xl blur-sm opacity-20" />

              <div className="relative">
                {/* Availability badge */}
                <motion.div
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-full text-cyan-700 font-medium text-sm mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></span>
                  Available for opportunities
                </motion.div>

                {/* Main description */}
                <motion.div
                  className="space-y-6 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                    I craft
                    <span className="bg-gradient-to-r from-cyan-700 to-blue-700 bg-clip-text text-transparent font-semibold mx-2">
                      immersive
                    </span>
                    and
                    <span className="bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent font-semibold mx-2">
                      engaging
                    </span>
                    digital products — blending clean design, thoughtful user
                    experiences, and precise code execution.
                  </p>

                  <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
                   My work bridges creativity with functionality. From seamless animations to responsive layouts, I focus on crafting interfaces that feel natural, intuitive, and memorable. Every detail matters, because in great design, nothing is accidental. I am still learning and constantly experimenting, trying my best to grow every day and adapt to the evolving AI-driven era.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <div className="flex items-center text-sm text-gray-400">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                      Based in India
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                      Open to remote work
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PolishedHero;
