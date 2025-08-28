import React, { useRef, useEffect, useState } from "react";

function ProfessionalPortfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Function to scroll to the projects section
  const handleViewWorkClick = () => {
    const projectsSection = document.getElementById("Projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="Home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800"
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 l -60 0 l 0 -60 z' fill='none' stroke='%23ffffff' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
        }}
      />

      {/* Main Content Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between min-h-screen py-12 lg:py-0 gap-12">
        {/* Left Section - Main Content */}
        <div className="w-full lg:w-3/5 flex flex-col justify-center text-center lg:text-left">
          {/* Main Heading */}
          <div className="mb-4 py-20">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-4">
              <span className="block text-zinc-300 mb-2">Hello,</span>
              <span className="bg-gradient-to-r from-blue-500 via-cyan-700 to-emerald-800 bg-clip-text text-transparent">
                I'm Sudhanshu
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Passionate{" "}
              <span className="text-blue-600 font-semibold">
                Full Stack Developer
              </span>{" "}
              crafting modern web experiences with{" "}
              <span className="text-emerald-700 font-semibold">clean code</span>{" "}
              and innovative solutions.
            </p>
          </div>

          {/* Skills Pills */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8 ">
            {["React", "js", "Java", "Spring-Boot", "MongoDB", "express"].map(
              (skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-blue-400/50 transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* Call to Action Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
            <button
              onClick={handleViewWorkClick} // <<< THIS IS THE ONLY CHANGE
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-800 to-cyan-800 text-white font-semibold rounded-xl overflow-hidden shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 transform">
              <div
                className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </button>

            <button
              onClick={() => window.open("/sresume.pdf", "_blank")}
              className="px-8 py-4 border-2 border-gray-600 text-gray-300 font-semibold rounded-xl hover:bg-white/5 hover:border-gray-500 hover:text-white transition-all duration-300 hover:scale-105 transform"
            >
              Download Resume
            </button>
          </div>

          {/* Professional Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-sm mx-auto lg:mx-0">
            <div className="text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                1+
              </div>
              <div className="text-gray-400 text-sm">Years</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                100%
              </div>
              <div className="text-gray-400 text-sm">Quality</div>
            </div>
          </div>
        </div>

        {/* Right Section - Interactive Profile Card */}
        <div className="w-full lg:w-2/5 flex justify-center items-center ">
          <div className="relative w-full max-w-lg py-20">
            {/* Main Profile Card */}
            <div className="relative bg-gradient-to-br from-gray-900/60 to-gray-800/40 backdrop-blur-2xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 group">
              {/* Profile Header with Avatar */}
              <div className="relative px-8 py-8 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-b border-white/10">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar with animated border */}
                  <div className="relative mb-6">
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 rounded-full p-1"
                      style={{
                        animation: "spin 8s linear infinite",
                      }}
                    >
                      <div className="w-20 h-20 bg-gray-800 rounded-full"></div>
                    </div>
                    <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full overflow-hidden shadow-lg">
                      <img
                        src="/images/pro.jpeg"
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute animate-pulse -top-1 -right-1 w-6 h-6 bg-emerald-500/30 rounded-full flex items-center justify-center">
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/30">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-emerald-300 text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Achievement Cards */}
              <div className="p-8">
                <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  Inventive Laurels
                </h4>

                <div className="space-y-4">
                  {/* Animated Code Blocks */}
                  <div className="group relative bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-4 border border-blue-500/20 hover:border-blue-400/50 transition-all duration-500 overflow-hidden">
                    <div className="absolute -top-2 -right-2 w-16 h-16 bg-blue-400/10 rounded-full animate-ping"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                          <span className="text-white text-xs font-mono font-bold">{`</>`}</span>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">
                            Clean Code Architect
                          </p>
                          <p className="text-gray-400 text-xs">
                            Writing maintainable solutions
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700/30 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-blue-400 to-cyan-400 h-1.5 rounded-full animate-pulse"
                          style={{ width: "95%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Design Block */}
                  <div className="group relative bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-4 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 overflow-hidden">
                    <div
                      className="absolute -top-2 -left-2 w-12 h-12 bg-purple-400/10 rounded-full"
                      style={{ animation: "bounce 2s infinite" }}
                    ></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">
                            UI/UX Innovator
                          </p>
                          <p className="text-gray-400 text-xs">
                            Crafting beautiful interfaces
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700/30 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-purple-400 to-pink-400 h-1.5 rounded-full animate-pulse"
                          style={{ width: "88%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Performance Block */}
                  <div className="group relative bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl p-4 border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-500 overflow-hidden">
                    <div
                      className="absolute top-2 right-2 w-8 h-8 bg-emerald-400/10 rounded-full"
                      style={{ animation: "pulse 1.5s infinite" }}
                    ></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">
                            Performance Optimizer
                          </p>
                          <p className="text-gray-400 text-xs">
                            Speed & efficiency focused
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700/30 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-emerald-400 to-teal-400 h-1.5 rounded-full animate-pulse"
                          style={{ width: "92%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="px-8 pb-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-2xl p-4 text-center hover:bg-white/10 transition-all duration-200">
                    <div className="text-2xl font-bold text-blue-400 mb-1">
                      4.9★
                    </div>
                    <div className="text-gray-400 text-xs">Client Rating</div>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-4 text-center hover:bg-white/10 transition-all duration-200">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">
                      24h
                    </div>
                    <div className="text-gray-400 text-xs">Response Time</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-emerald-800/30  to-transparent rounded-2xl backdrop-blur-xl border border-white/10 rotate-12 hover:rotate-0 transition-transform animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-emerald-600/30 to-cyan-800/30 rounded-xl backdrop-blur-xl border border-white/10 rotate-45 hover:rotate-12 transition-transform animate-pulse"></div>
            <div className="absolute top-1/3 -left-3 w-6 h-6 bg-gradient-to-br from-purple-800/40 to-pink-800/40 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Floating Background Elements */}
      <div
        className="absolute top-20 left-10 w-10 h-60 bg-gradient-to-b animate-pulse from-emerald-700/30 to-transparent rounded-full  "
        style={{
          transform: `translateY(${mousePosition.y * 20}px) translateX(${
            mousePosition.x * 10
          }px)`,
        }}
      />
      <div
        className="absolute top-40 right-16 w-10  animate-pulse h-60 bg-gradient-to-r  from-emerald-700/30 to-transparent rounded-full  "
        style={{
          transform: `translateY(${-mousePosition.y * 15}px) translateX(${
            -mousePosition.x * 8
          }px)`,
        }}
      />
      <div
        className="absolute bottom-32 left-1/3 w-10 h-60 bg-gradient-to-r animate-pulse from-emerald-800/30 to-transparent rounded-full  "
        style={{
          transform: `translateY(${mousePosition.y * -10}px) translateX(${
            mousePosition.x * 12
          }px)`,
        }}
      />
    </section>
  );
}

export default ProfessionalPortfolio;