import React, { useState, useRef, useEffect } from "react";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
  Zap,
  Code,
  Database,
  Check,
  X,
} from "lucide-react";

// MODIFIED: Floating Particle System with continuous animation
const ParticleField = ({ mousePosition, isActive }) => {
  // Use useRef to initialize particles only once to ensure smooth, persistent animation
  const particlesRef = useRef(
    Array.from({ length: 50 }, (_, i) => ({
      // Increased particle count for a fuller effect
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 5 + 7, // Random duration between 7s and 12s
      delay: Math.random() * 7, // Random delay up to 7s
      color: ["#3B82F6", "#8B5CF6", "#10B981", "#F59E0B"][
        Math.floor(Math.random() * 4)
      ],
      // Custom properties for unique animation paths for each particle
      floatX: Math.random() * 20 - 10,
      floatY: Math.random() * 30 - 15,
    }))
  );

  return (
    <div
      id="contact"
      className="absolute inset-0 overflow-hidden pointer-events-none">
      {particlesRef.current.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.color,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            filter: "blur(1.5px)",
            opacity: 0.6,
            // Mouse interaction is smoothly transitioned
            transform: isActive
              ? `translate(${(mousePosition.x - 0.5) * 40}px, ${
                  (mousePosition.y - 0.5) * 40
                }px)`
              : "translate(0, 0)",
            // Use CSS custom properties to give each particle a unique float animation
            "--float-x": `${particle.floatX}px`,
            "--float-y": `${particle.floatY}px`,
            animation: `float ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
            transition: "transform 0.4s ease-out",
          }}
        />
      ))}
    </div>
  );
};

// Enhanced Social Icon Component (Unchanged)
const SocialIcon = ({ icon: Icon, href, label, color, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative group transform transition-all duration-300 hover:scale-110"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}s both`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`absolute -inset-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          background: `conic-gradient(from 0deg, ${color}, transparent, ${color})`,
          filter: "blur(6px)",
          animation: isHovered ? "spin 2s linear infinite" : "",
        }}
      />
      <div
        className="relative w-14 h-14 rounded-xl flex items-center justify-center backdrop-blur-lg border border-zinc-600 transition-all duration-300"
        style={{
          background: `linear-gradient(135deg, ${color}15, rgba(39, 39, 42, 0.8))`,
          boxShadow: `0 8px 32px ${color}20`,
          transform: isHovered
            ? "rotateY(180deg) scale(1.1)"
            : "rotateY(0deg) scale(1)",
        }}
      >
        <Icon
          size={24}
          className="text-white drop-shadow-lg transition-all duration-300"
          style={{
            filter: `drop-shadow(0 0 8px ${color})`,
            transform: isHovered ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        />
        {isHovered && (
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full animate-ping"
                style={{
                  background: color,
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${
                    25 * Math.cos((i * Math.PI * 2) / 6)
                  }px, ${25 * Math.sin((i * Math.PI * 2) / 6)}px)`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: "0.8s",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div
        className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-lg backdrop-blur-lg border border-zinc-600 transition-all duration-200 ${
          isHovered
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-80 -translate-y-1"
        }`}
        style={{
          background: `linear-gradient(135deg, ${color}20, rgba(39, 39, 42, 0.9))`,
        }}
      >
        <span className="text-xs text-white font-medium">{label}</span>
      </div>
    </a>
  );
};

// MODIFIED: Form Field inputs now have a transparent background.
const FormField = ({
  type,
  placeholder,
  required,
  rows,
  isTextarea,
  value,
  onChange,
  name,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.length > 0;

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const inputClass = `
    w-full p-4 bg-transparent
    border-2 rounded-xl text-white placeholder-transparent backdrop-blur-sm
    transition-all duration-300 focus:outline-none resize-none
    ${
      isFocused || hasValue
        ? "border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.25)]"
        : "border-zinc-600 hover:border-zinc-500"
    }
  `;

  return (
    <div className="relative transform transition-all duration-300 hover:scale-[1.01]">
      <label
        className={`absolute left-4 pointer-events-none transition-all duration-300 font-medium ${
          isFocused || hasValue
            ? "text-blue-400 text-xs -top-2.5 bg-slate-900 px-2 rounded-md"
            : "text-gray-400 text-base top-4"
        }`}
      >
        {placeholder}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>

      {isFocused && (
        <div
          className="absolute -inset-0.5 rounded-xl opacity-30 animate-spin"
          style={{
            background:
              "conic-gradient(from 0deg, #3B82F6, #8B5CF6, #10B981, #3B82F6)",
            filter: "blur(1px)",
            animationDuration: "3s",
          }}
        />
      )}

      {isTextarea ? (
        <textarea
          name={name}
          rows={rows}
          required={required}
          className={inputClass}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={onChange}
          value={value}
          placeholder={placeholder}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          className={inputClass}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={onChange}
          value={value}
          placeholder={placeholder}
        />
      )}

      {isFocused && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full animate-bounce"
              style={{
                left: `${25 + i * 20}%`,
                top: "50%",
                animationDelay: `${i * 0.2}s`,
                animationDuration: "1.5s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// Contact Info Item (Unchanged)
const ContactItem = ({ icon: Icon, label, value, href, color, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative transform transition-all duration-300 hover:scale-105"
      style={{
        animation: `slideInLeft 0.6s ease-out ${delay}s both`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="flex items-center space-x-4 p-5 rounded-xl backdrop-blur-lg border border-zinc-600 hover:border-zinc-500 transition-all duration-300"
        style={{
          background: `linear-gradient(135deg, ${color}10, rgba(39, 39, 42, 0.6))`,
          boxShadow: isHovered
            ? `0 10px 30px ${color}25`
            : "0 4px 15px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div
          className="p-3 rounded-lg animate-pulse"
          style={{
            background: `linear-gradient(135deg, ${color}25, ${color}15)`,
            animationDuration: "6s",
          }}
        >
          <Icon
            size={22}
            className="text-white"
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </div>
        <div className="flex-1">
          <p className="text-gray-300 text-sm font-medium mb-1">{label}</p>
          {href ? (
            <a
              href={href}
              className="text-white hover:text-blue-400 transition-colors font-medium"
              style={{ textShadow: `0 0 8px ${color}30` }}
            >
              {value}
            </a>
          ) : (
            <p
              className="text-white font-medium"
              style={{ textShadow: `0 0 8px ${color}30` }}
            >
              {value}
            </p>
          )}
        </div>
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full animate-ping"
                style={{
                  background: color,
                  left: `${20 + i * 20}%`,
                  top: `${40 + (i % 2) * 20}%`,
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: "1s",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Success/Error Toast Component (Unchanged)
const Toast = ({ type, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl backdrop-blur-lg border flex items-center space-x-3 transform transition-all duration-300 ${
        type === "success"
          ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-100"
          : "bg-red-500/20 border-red-500/50 text-red-100"
      }`}
      style={{
        animation: "slideInRight 0.3s ease-out",
      }}
    >
      {type === "success" ? (
        <Check size={20} className="text-emerald-400" />
      ) : (
        <X size={20} className="text-red-400" />
      )}
      <span className="font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-4 hover:opacity-70 transition-opacity"
      >
        <X size={16} />
      </button>
    </div>
  );
};

const ContactFooter = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [isFormHovered, setIsFormHovered] = useState(false);
  const containerRef = useRef(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setToast({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setToast({
        type: "error",
        message:
          "Failed to send message. Please try again or contact me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const socialLinks = [
    {
      icon: Twitter,
      href: "https://x.com/SidYadav_2006?t=jgwxhBAHYmRUhioCMBugEw&s=09",
      label: "Twitter",
      color: "#1DA1F2",
      delay: 0.1,
    },
    {
      icon: Github,
      href: "https://github.com/Sudhanshuy2006",
      label: "GitHub",
      color: "#6366f1",
      delay: 0.2,
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/help/linkedin/?trk=p_settings_helpcenter_globalnav_android",
      label: "LinkedIn",
      color: "#0077B5",
      delay: 0.3,
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sudhanshuy213@gmail.com",
      href: "mailto:sudhanshuy213@gmail.com",
      color: "#3B82F6",
      delay: 0.1,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 76xxxxxx",
      href: "tel:+9176xxxxxxx",
      color: "#10B981",
      delay: 0.2,
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Uttar Pradesh, India",
      color: "#F59E0B",
      delay: 0.3,
    },
  ];

  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.8;
          }
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes float {
          0% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(var(--float-x), var(--float-y));
          }
          100% {
            transform: translate(0, 0);
          }
        }
      `}</style>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <footer
        ref={containerRef}
        className="relative min-h-screen w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-slate-800 via-gray-900 to-slate-900  border-t-4 border-slate-800 "
      >
        <ParticleField mousePosition={mousePosition} isActive={isFormHovered} />

        {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3e%3cpath d='m 60 0 l 0 60 l -60 0 l 0 -60 z' fill='none' stroke='%23ffffff' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`,
        }}
      />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 
             bg-gradient-to-br from-cyan-500 via-blue-800 to-indigo-700 
             bg-clip-text text-transparent "
            >
              Get In Touch
            </h2>

            <p className="text-lg sm:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              Ready to bring your ideas to life? Let's create something amazing
              together!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <ContactItem key={index} {...item} />
                ))}
              </div>
              <div className="pt-8">
                <h3 className="text-2xl font-bold text-zinc-400 mb-8 text-center lg:text-left">
                  Connect With Me
                </h3>
                <div className="flex justify-center lg:justify-start space-x-6">
                  {socialLinks.map((social, index) => (
                    <SocialIcon key={index} {...social} />
                  ))}
                </div>
              </div>
            </div>

            <div
              className="relative transform transition-all duration-300 hover:scale-[1.01]"
              onMouseEnter={() => setIsFormHovered(true)}
              onMouseLeave={() => setIsFormHovered(false)}
            >
              <form
                onSubmit={handleSubmit}
                className="relative p-6 sm:p-8 rounded-3xl backdrop-blur-lg border border-zinc-600"
                style={{
                  background: `linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(147, 51, 234, 0.08))`,
                  boxShadow: isFormHovered
                    ? "0 25px 50px rgba(59, 130, 246, 0.15)"
                    : "0 20px 40px rgba(0, 0, 0, 0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="absolute -inset-0.5 rounded-3xl opacity-30 animate-spin"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #1E40AF,#065F46, #5B21B6, #155E75)",
                    filter: "blur(2px)",
                    animationDuration: "6s",
                  }}
                />
                <div className="relative z-10 space-y-6">
                  <h3
                    className="text-3xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-700  to-purple-700  bg-clip-text text-transparent text-center mb-8"
                  >
                    Send Message
                  </h3>
                  <FormField
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={handleInputChange("name")}
                  />
                  <FormField
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={handleInputChange("email")}
                  />
                  <FormField
                    name="message"
                    placeholder="Your Message"
                    required
                    isTextarea
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange("message")}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full relative p-4 rounded-xl font-bold text-lg text-zinc-300 overflow-hidden disabled:opacity-70 transform transition-all duration-300 ${
                      !isSubmitting ? "hover:scale-105 active:scale-95" : ""
                    }`}
                    style={{
                      boxShadow: isSubmitting
                        ? "0 0 30px rgba(147, 51, 234, 0.6)"
                        : "0 8px 25px rgba(59, 130, 246, 0.4)",
                    }}
                  >
                    <div
                      className="absolute inset-0 animate-pulse"
                      style={{
                        background:
                          "linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)",
                        animationDuration: "1.2s",
                      }}
                    />
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Send Message</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
