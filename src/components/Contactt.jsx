import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import { FaTwitter } from "react-icons/fa";
import { SlSocialLinkedin } from "react-icons/sl";

const ContactFooter = () => {
  const [isTyping, setIsTyping] = useState(false);

  return (
    <footer className=" text-white py-16 px-6 sm:px-12 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-10">
        {/* Contact Info */}
        <div className="flex flex-col space-y-10 text-zinc-300 max-w-md">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, duration: 1.1, delay: 0.3 }}
            className="text-6xl text-zinc-400 font-extrabold "
          >
            Get in Touch
          </motion.h2>

          <div className="space-y-2 text-zinc-500">
            <p className="text-gray-400 text-md leading-relaxed">
              Have a project or just want to say hi? Send me a message or find me
              on social media.
            </p>
            <p>
              <span className="font-semibold text-zinc-400">Email:</span>{" "}
              <a href="mailto:your.email@example.com" className="">
                sudhanshuy213@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold  text-zinc-400">Phone:</span>{" "}
              <a href="tel:+1234567890" className="">
                +91 76830xxxx
              </a>
            </p>
            <p>
              <span className="font-semibold  text-zinc-400 ">Location:</span> uttar pradesh, India
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 100, duration: 1.1, delay: 0.3 }}
          className="flex flex-col w-full max-w-lg  bg-gradient-to-r from-zinc-900 to-indigo-900/50  space-y-5 bg-transparent bg-opacity-30 rounded-2xl p-8 shadow-lg"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks for reaching out! I'll get back to you soon.");
          }}
          onMouseMove={(e) => {
            if (isTyping) return;
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * 40;
            const rotateY = ((x - centerX) / centerX) * -40;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.07)`;
          }}
          onMouseLeave={(e) => {
            const card = e.currentTarget;
            card.style.transition = "transform 0.4s ease";
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
            setTimeout(() => {
              card.style.transition = "";
            }, 400);
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            className="p-4 rounded-lg bg-transparent border border-zinc-500 text-white placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            className="p-4 rounded-lg bg-transparent border border-zinc-500 text-white placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-500"
          />
          <textarea
            placeholder="Your Message"
            required
            rows={6}
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            className="p-4 rounded-lg bg-transparent border border-zinc-500 text-white placeholder-zinc-400 resize-none focus:outline-none focus:ring-1 focus:ring-zinc-500"
          />
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 7px " }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-gradient-to-r from-zinc-800 to-indigo-700/50  text-zinc-200 font-bold rounded-lg py-4 shadow-sm hover:shadow-[0_0_0_rgba(25,100,10,)] transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>

      {/* Footer Bottom */}
      <div className="mt-14 text-center text-zinc-500 text-sm select-none flex flex-col items-center gap-2">
        <p>© {new Date().getFullYear()} Sudhanshu Yadav. All rights reserved.</p>
        <div className="flex justify-center space-x-4 text-zinc-500 hover:text-indigo-900 transition-colors duration-300">
          <a
            href="https://x.com/SidYadav_2006?t=jgwxhBAHYmRUhioCMBugEw&s=09"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <FaTwitter size={20} />
          </a>
          <a
            href="https://github.com/Sudhanshuy2006"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/help/linkedin/?trk=p_settings_helpcenter_globalnav_android"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <SlSocialLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;