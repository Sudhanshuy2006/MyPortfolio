import { motion, AnimatePresence } from "motion/react";
import { a, div } from "motion/react-client";
import React, { useState } from "react";
import { FiGithub } from "react-icons/fi";
import { FaTwitter } from "react-icons/fa";
import { SlSocialLinkedin } from "react-icons/sl";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
// import { link } from 'react-router-dom';

function Header() {
  const [isopen, setIsopen] = useState(false);
  const menu = () => setIsopen(!isopen);

  //form contact....
  const [contactform, setcontactform] = useState(false);

  const openContactform = () => setcontactform(true);
  const closeContactform = () => setcontactform(false);

  return (
    <header className="w-full absolute z-50  transition-all  duration-300 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo name */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            duration: 1.2,
            delay: 0.3,
          }}
          className="logo flex items-center"
        >
          <div
            className="
    h-10 w-10 rounded-xl
    bg-gradient-to-br from-zinc-900 to-purple-900/50
    text-white text-xl font-bold
    flex items-center justify-center mr-3
    shadow-none
    transition-all duration-300 ease-in-out
    relative overflow-hidden
    hover:scale-110
    hover:shadow-[0_0_20px_rgba(139,92,246,0.4),inset_1px_1px_4px_rgba(255,255,255,0.1)]
    hover:bg-gradient-to-br hover:from-zinc-900 hover:to-violet-900/50
  ">
            S
          </div>
          <span
            className="
    text-xl sm:text-1xl md:text-1xl font-extrabold
     text-zinc-200 
    bg-clip-text text-transparent
    bg-[length:250%_250%]
    animate-[gradientMove_6s_linear_infinite]
    drop-shadow-[0_1px_3px_rgba(255,255,255,0.3)]
    transition-all duration-500 ease-in-out
    inline-block
"
          >
            Sudhanshu Yadav
          </span>
        </motion.div>

        {/* navigation bar */}

        <nav className="nav lg:flex hidden space-x-8">
  {[
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ].map((item, index) => (
    <motion.a
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: 0.7 + index * 0.2,
      }}
      key={item.name}
      className="relative text-gray-800 uppercase text-md tracking-tighter dark:text-gray-100 hover:text-violet-300 font-medium transition-colors duration-300 group"
      href={item.link}
    >
      {item.name}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-violet-500 group-hover:w-full transition-all duration-300"></span>
    </motion.a>
  ))}
</nav>

        <div className="md:flex hidden items-center space-x-4">
          {/* Hire Me Button */}
          <motion.button
            onClick={openContactform}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 1.5,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className=" px-5 py-2.5 rounded-xl
    bg-gradient-to-r to-purple-800
    text-white font-semibold uppercase tracking-wide
    border border-purple-900
    shadow-md shadow-violet-900/40
    transition-all duration-500 ease-in-out
    hover:from-black hover:to-violet-900/50
    hover:shadow-xl hover:shadow-purple-900/50
    hover:scale-105
    relative overflow-hidden group
  "
          >
            hire me
          </motion.button>
        </div>

        {/* mobile menu */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileTap={{ scale: 0.6 }}
            onClick={menu}
            className="text:gray-300"
          >
            {isopen ? (
              <RxCross2 className="h-6 w-6" />
            ) : (
              <GiHamburgerMenu className="h-6 w-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* mobile menu */}
      <motion.div
        
        initial={{ opacity: 0, height: 0, marginTop: 0, rotateX: -8 }}
        animate={{
          opacity: isopen ? 1 : 0,
          height: isopen ? "auto" : 0,
          marginTop: isopen ? 16 : 0,
          rotateX: isopen ? 0 : -8,
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className={`md:hidden overflow-hidden rounded-2xl px-8 py-8
    relative
    shadow-2xl space-y-8 backdrop-blur-md`}
        style={{
          pointerEvents: isopen ? "auto" : "none",
          background: `radial-gradient(circle at center, #7c3aed 0%, #1e0b35 80%)`,
          color: "#cdb4db",
        }}
      >
        {/* Stars container */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(2px 2px at 10% 20%, #cdb4db, transparent), radial-gradient(1.5px 1.5px at 40% 80%, #a78bfa, transparent), radial-gradient(1.7px 1.7px at 80% 30%, #8b5cf6, transparent)",
            backgroundRepeat: "repeat",
            backgroundSize: "100px 100px",
            animation: "twinkle 6s infinite alternate",
            opacity: 0.6,
            borderRadius: "1rem",
          }}
        ></div>

        <nav className="relative flex flex-col space-y-8 z-10">
          {["Home", "About", "Projects", "Experience", "Contact"].map(
            (item) => (
              <motion.a
                key={item}
                onClick={menu}
                href="#"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-2xl font-semibold tracking-wide
          text-violet-300 border-b border-violet-400 border-opacity-40
          hover:text-indigo-400 hover:border-indigo-400
          transition duration-200 pb-1"
                style={{
                  borderBottomWidth: "1.5px",
                  textShadow: "0 0 8px rgba(147,112,219,0.7)",
                }}
                whileHover={{
                  scale: 1.1,
                  textShadow: "0 0 14px rgba(138,43,226,1)",
                  transition: { duration: 0, ease: "easeInOut" },
                }}
              >
                {item}
              </motion.a>
            )
          )}
        </nav>

        <style>{`
    @keyframes twinkle {
      0% {opacity: 0.6;}
      50% {opacity: 0.9;}
      100% {opacity: 0.6;}
    }
  `}</style>

        <button
          onClick={() => {
            menu();
            openContactform();
          }}
          className="mt-6 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-violet-700 to-violet-500 text-white text-lg font-semibold tracking-wide shadow-lg hover:shadow-xl hover:from-violet-800 hover:to-violet-600 transition-all duration-300 ease-in-out"
        >
          Contact Me
        </button>
      </motion.div>

      {/* contact form */}
      <AnimatePresence>
        {contactform && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeContactform}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 20, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-violet-500/20 bg-white/5 backdrop-blur-xl shadow-2xl p-8 text-white"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-violet-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75l9.464 5.678a1.5 1.5 0 001.572 0L22.75 6.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25v-10.5M2.25 6.75v10.5A2.25 2.25 0 004.5 19.5h0"
                    />
                  </svg>
                  <h2 className="text-3xl font-bold tracking-tight text-white">
                    Contact Me
                  </h2>
                </div>
                <button onClick={closeContactform}>
                  <RxCross2 className="w-6 h-6 text-gray-300 hover:text-red-500 transition" />
                </button>
              </div>

              {/* Form */}
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-violet-300 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Alex den"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition-all duration-200 hover:shadow-md hover:shadow-violet-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-violet-300 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="example@domain.com"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition-all duration-200 hover:shadow-md hover:shadow-violet-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-violet-300 mb-1"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Type your message here..."
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 text-white placeholder-gray-400 transition-all duration-200 hover:shadow-md hover:shadow-violet-500/20"
                  ></textarea>
                </div>

                {/* Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="w-full py-3 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-semibold shadow-xl hover:shadow-fuchsia-500/30 transition-all duration-300 tracking-wide"
                >
                  🚀 Send Message
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
