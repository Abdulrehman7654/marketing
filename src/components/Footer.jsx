import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Linkedin, Instagram, Twitter, Mail, MapPin, ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const columns = footerRef.current.querySelectorAll(".footer-col");
    gsap.fromTo(
      columns,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );

    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0b0b0f] text-gray-300 pt-20 pb-10 px-6 sm:px-10 lg:px-20 overflow-hidden"
    >
      {/* ✨ Subtle Gradient Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,_rgba(100,100,255,0.15),_transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-700/50 pb-12 relative z-10">
        {/* Brand Info */}
        <div className="footer-col">
          <h3 className="text-white font-semibold text-2xl mb-4">ElevateMark</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            We craft impactful brand stories, design meaningful experiences, and
            build strategies that help businesses thrive in the modern digital world.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Services", "Blog", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4 className="text-white font-semibold text-lg mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Strategy & Growth</li>
            <li>Creative Design</li>
            <li>Digital Marketing</li>
            <li>Brand Identity</li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div className="footer-col">
          <h4 className="text-white font-semibold text-lg mb-4">Connect With Us</h4>
          <div className="flex items-center gap-2 mb-3 text-sm">
            <Mail size={16} /> <span>abdulrehmanshahid486@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 mb-6 text-sm">
            <MapPin size={16} /> <span>Rahim Yar Khan, Pakistan</span>
          </div>

          <div className="flex space-x-4">
            {[Linkedin, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 pt-8 relative z-10">
        <p>© 2025 ElevateMark. All Rights Reserved.</p>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full shadow-lg transition-all duration-300 ease-out z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  );
};

export default Footer;