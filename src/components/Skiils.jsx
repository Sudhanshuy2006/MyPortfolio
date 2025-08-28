import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Skills = () => {
  const [activePortal, setActivePortal] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Modern User Interfaces',
      icon: '🔮',
      color: 'from-cyan-400 via-blue-500 to-indigo-600',
      glowColor: 'cyan',
      skills: [
        { name: 'React.js', level: 95, icon: '⚛️', specialty: 'Component Architecture' },
        { name: 'JavaScript', level: 90, icon: '🔷', specialty: 'Type Safety' },
        { name: 'Css', level: 88, icon: '▲', specialty: 'Full-Stack Apps' },
        { name: 'Tailwind CSS', level: 92, icon: '💨', specialty: 'Responsive Design' },
        { name: 'Framer Motion', level: 87, icon: '✨', specialty: 'Smooth Animations' },
        { name: 'Three.js', level: 84, icon: '🎭', specialty: '3D Graphics' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      subtitle: 'Server & Database',
      icon: '⚡',
      color: 'from-emerald-400 via-green-500 to-teal-600',
      glowColor: 'emerald',
      skills: [
   { name: 'Java', level: 93, icon: '🟢', specialty: 'Backend Development' },
{ name: 'Spring Boot', level: 86, icon: '🌱', specialty: 'Java Framework' },
{ name: 'Microservices', level: 90, icon: '🧩', specialty: 'Distributed Architecture' },
{ name: 'MongoDB', level: 88, icon: '🍃', specialty: 'NoSQL Database' },
{ name: 'MySQL', level: 85, icon: '🗄️', specialty: 'Relational Database' },
{ name: 'REST APIs', level: 92, icon: '🔌', specialty: 'API Development' }

      ]
    },
    {
      id: 'tools',
      title: 'Setup & Flow',
      subtitle: 'Development Environment',
      icon: '⚙️',
      color: 'from-purple-400 via-pink-500 to-red-500',
      glowColor: 'purple',
      skills: [
        { name: 'Git & GitHub', level: 96, icon: '🔧', specialty: 'Version Control' },
        { name: 'VS Code', level: 98, icon: '💻', specialty: 'Code Editor' },
        { name: 'Figma', level: 89, icon: '🎯', specialty: 'UI/UX Design' },
        { name: 'Penpot', level: 84, icon: '📦', specialty: 'Build Tools' },
      ]
    }
  ];

  const handlePortalClick = (categoryId) => {
    setActivePortal(activePortal === categoryId ? null : categoryId);
  };

  const SkillCard = ({ skill, index, categoryColor }) => (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      onMouseEnter={() => setHoveredSkill(skill.name)}
      onMouseLeave={() => setHoveredSkill(null)}
    >
      <div className="relative p-4 sm:p-5 rounded-xl bg-slate-800/80 backdrop-blur-xl border border-white/10 shadow-lg overflow-hidden">
        
        {/* Hover glow effect */}
        {hoveredSkill === skill.name && (
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${categoryColor} opacity-10 rounded-xl`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Skill Icon */}
        <motion.div 
          className="text-3xl sm:text-4xl mb-3 text-center"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          {skill.icon}
        </motion.div>
        
        {/* Skill Information */}
        <div className="text-center">
          <h3 className="text-lg font-bold text-white mb-1">{skill.name}</h3>
          <p className="text-xs text-gray-400 mb-3">{skill.specialty}</p>
          
          {/* Progress Circle */}
          <div className="relative w-12 h-12 mx-auto mb-2">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="transparent"
                stroke="rgb(55, 65, 81)"
                strokeWidth="6"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="35"
                fill="transparent"
                stroke="url(#gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: skill.level / 100 }}
                transition={{ duration: 1, delay: index * 0.1 }}
                style={{
                  strokeDasharray: 219.8,
                  strokeDashoffset: 219.8 - (219.8 * skill.level) / 100
                }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-semibold text-white">{skill.level}%</span>
            </div>
          </div>
        </div>

        {/* Tooltip */}
        <AnimatePresence>
          {hoveredSkill === skill.name && (
            <motion.div
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-md border border-gray-700/50 rounded-lg px-3 py-2 whitespace-nowrap z-50 shadow-xl"
              initial={{ opacity: 0, y: 5, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-white font-medium text-sm">{skill.specialty}</div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/90" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );

  return (
    <div
    id='skills'  className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800  border-t-4 border-slate-800 relative overflow-hidden">
      
       {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 l -60 0 l 0 -60 z' fill='none' stroke='%23ffffff' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
        }}
      />

      <section className="relative min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16 max-w-6xl"
          initial={{ opacity: 0, y: -30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-5xl sm:text-5xl md:text-6xl mb-4 font-bold bg-gradient-to-r from-cyan-800 via-blue-800 to-purple-800 bg-clip-text text-transparent"
          >
            SKILLS & EXPERTISE
          </motion.h1>
          
          <motion.p
            className="text-lg text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Technologies and tools I use to bring ideas to life
          </motion.p>
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8 max-w-7xl w-full mb-12"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6,  }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + (index * 0.2) }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div 
                className="relative h-80 perspective-1000"
                onClick={() => handlePortalClick(category.id)}
              >
                
                {/* Category Card */}
                <motion.div
                  className={`relative h-full rounded-2xl bg-gradient-to-br ${category.color} p-0.5 shadow-2xl`}
                  whileHover={{
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-slate-900/95 via-gray-900/95 to-black/95 rounded-2xl relative overflow-hidden backdrop-blur-xl">
                    
                    {/* Category Content */}
                    <div className="relative p-6 h-full flex flex-col justify-center items-center text-center">
                      
                      {/* Category Icon */}
                      <motion.div
                        className="text-5xl sm:text-6xl mb-4"
                        whileHover={{ 
                          scale: 1.1,
                          rotate: [0, -10, 10, 0]
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        {category.icon}
                      </motion.div>
                      
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        {category.title}
                      </h2>
                      
                      <p className="text-gray-300 mb-6 text-sm">
                        {category.subtitle}
                      </p>
                      
                      {/* View Skills Button */}
                      <motion.button
                        className={`px-6 py-3 bg-gradient-to-r ${category.color} rounded-xl text-white font-semibold text-sm shadow-lg`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {activePortal === category.id ? 'Close Skills' : 'View Skills'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                {/* Skills Modal */}
                <AnimatePresence>
                  {activePortal === category.id && (
                    <motion.div
                      className="absolute inset-0 bg-black/95 backdrop-blur-2xl rounded-2xl z-20 overflow-hidden"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      {/* Close Button */}
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePortal(null);
                        }}
                        className="absolute top-4 right-4 w-8 h-8 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center text-white font-bold z-30"
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ×
                      </motion.button>

                      {/* Modal Header */}
                      <div className="p-4 text-center border-b border-white/10">
                        <motion.div 
                          className="text-3xl mb-2"
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {category.icon}
                        </motion.div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          {category.title}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {category.skills.length} Technologies
                        </p>
                      </div>

                      {/* Skills Grid */}
                      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto">
                        {category.skills.map((skill, skillIndex) => (
                          <SkillCard 
                            key={skill.name}
                            skill={skill} 
                            index={skillIndex}
                            categoryColor={category.color}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          {[
            { label: 'Technologies', value: '8+', color: 'from-blue-700 to-cyan-700' },
            { label: 'Work on the projec', value: '10+', color: 'from-green-700 to-emerald-700' },
            { label: 'Experience', value: '1+ Years', color: 'from-purple-700 to-pink-700' },
            { label: 'Proficiency', value: '99%', color: 'from-orange-700 to-red-700' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.4 + (index * 0.1) }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <div className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-xs sm:text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <style jsx>{`
        .overflow-y-auto::-webkit-scrollbar {
          width: 4px;
        }
        .overflow-y-auto::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 2px;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #06b6d4, #3b82f6);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};

export default Skills;