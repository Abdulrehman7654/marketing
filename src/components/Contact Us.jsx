import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Instagram, Linkedin, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [isSent, setIsSent] = useState(false);
  const sectionRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  // Ripple animation handler
  const handleRipple = (e) => {
    const button = buttonRef.current;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple");

    const rippleContainer = button.querySelector(".ripple-container");
    rippleContainer.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 px-6 sm:px-10 lg:px-20 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-pink-50"
    >
      {/* Glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,105,180,0.15)_0%,transparent_75%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 font-[Poppins] mb-4 tracking-tight">
            Let's Shape the Future of Your Brand Together
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to take the next step? Reach out to our team and let's create
            something that truly stands out.
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">
                Get in Touch
              </h3>
              <p className="text-gray-600 mt-2 leading-relaxed">
                We'd love to collaborate with you! Whether it's a new campaign,
                creative strategy, or complete brand revamp — let's make it
                happen.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center space-x-4 text-gray-700 hover:text-pink-600 transition-colors">
                <Mail size={22} />
                <span>abdulrehmanshahid486@gmail.com</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-700 hover:text-pink-600 transition-colors">
                <Phone size={22} />
                <span>+92 3246962682</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-700 hover:text-pink-600 transition-colors">
                <MapPin size={22} />
                <span>Gulshan Iqbal street 9,Rahim Yar Khan, Pakistan</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-6 pt-6">
              {[Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="p-3 bg-white shadow-md rounded-full hover:bg-pink-50 hover:shadow-pink-200 text-gray-700 hover:text-pink-600 transition-all"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-gray-200 relative overflow-hidden"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  required
                  className="peer w-full bg-transparent border-b-2 border-gray-300 text-gray-800 placeholder-transparent focus:outline-none focus:border-pink-500 transition-all"
                  placeholder="Your Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 -top-3.5 text-gray-500 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-pink-500 transition-all"
                >
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  required
                  className="peer w-full bg-transparent border-b-2 border-gray-300 text-gray-800 placeholder-transparent focus:outline-none focus:border-pink-500 transition-all"
                  placeholder="Your Email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 -top-3.5 text-gray-500 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-pink-500 transition-all"
                >
                  Your Email
                </label>
              </div>
            </div>

            <div className="relative mt-8">
              <input
                type="text"
                id="subject"
                required
                className="peer w-full bg-transparent border-b-2 border-gray-300 text-gray-800 placeholder-transparent focus:outline-none focus:border-pink-500 transition-all"
                placeholder="Subject"
              />
              <label
                htmlFor="subject"
                className="absolute left-0 -top-3.5 text-gray-500 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-pink-500 transition-all"
              >
                Subject
              </label>
            </div>

            <div className="relative mt-8">
              <textarea
                id="message"
                rows="5"
                required
                className="peer w-full bg-transparent border-b-2 border-gray-300 text-gray-800 placeholder-transparent focus:outline-none focus:border-pink-500 transition-all resize-none"
                placeholder="Message"
              ></textarea>
              <label
                htmlFor="message"
                className="absolute left-0 -top-3.5 text-gray-500 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-pink-500 transition-all"
              >
                Message
              </label>
            </div>

            {/* Neon Ripple Button */}
            <motion.button
              ref={buttonRef}
              type="submit"
              onClick={handleRipple}
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(236,72,153,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="relative mt-10 w-full flex items-center justify-center gap-2 bg-pink-600 text-white py-3 rounded-xl font-semibold shadow-md overflow-hidden transition-all"
            >
              <span className="ripple-container absolute inset-0 overflow-hidden rounded-xl"></span>
              Send Message <Send size={18} />
            </motion.button>

            {isSent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-black-600 mt-4 text-center font-medium"
              >
                 Message sent successfully!
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;