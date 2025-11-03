import React, { useState } from 'react';

// NEW: High-level, custom SVG Logo for "Propulse Promoter" (Vibrant Gold Theme)
// Uses a rich black, *vibrant gold* gradient, and an upward-moving 'wave' line.
const PropulseLogoSVG = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 280 40" 
        className="h-10 w-auto"
        role="img"
        aria-label="Propulse Promoter Logo"
    >
        {/* Define Gradient for the 'Promoter' text and symbol (Brighter Gold) */}
        <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                {/* Vibrant Saffron/Gold Gradient */}
                <stop offset="0%" style={{stopColor: "#FFC300", stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: "#FF9800", stopOpacity: 1}} />
            </linearGradient>
            <linearGradient id="blackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                {/* Premium Jet Black Gradient for contrast */}
                <stop offset="0%" style={{stopColor: "#1A1A1A", stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: "#000000", stopOpacity: 1}} />
            </linearGradient>
        </defs>

        {/* Text: Propulse (Bold, Black) */}
        <text 
            x="0" 
            y="30" 
            fontFamily="Inter, sans-serif" 
            fontSize="30" 
            fontWeight="900" 
            fill="url(#blackGradient)"
        >
            Propulse
        </text>

        {/* Text: Promoter (Vibrant Gold Gradient, Accent) */}
        <text 
            x="140" 
            y="30" 
            fontFamily="Inter, sans-serif" 
            fontSize="30" 
            fontWeight="900" 
            fill="url(#goldGradient)"
        >
            Promoter
        </text>

        {/* Symbol: Stylized upward wave/propulsion line above 'Promoter' (Vibrant Gold) */}
        <path 
            d="M 140 10 Q 170 0, 210 10 T 260 10" 
            stroke="url(#goldGradient)" 
            strokeWidth="3" 
            fill="none" 
            strokeLinecap="round"
        />
    </svg>
);


// Inline SVG for the Hamburger Menu Icon (using Lucide style)
const MenuIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

// Inline SVG for the Close/X Icon (using Lucide style)
const XIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const navItems = [
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact Us', href: '#contact' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    // NOTE: This is where you would integrate GSAP logic for a smooth toggle animation.
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg font-sans transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
        <div className="flex items-center h-20 relative">
          
          {/* Logo - Left Side: Now using the high-quality SVG */}
          <a href="#hero" className="flex items-center text-2xl font-extrabold tracking-tight text-black transition duration-300 hover:opacity-90 z-10">
            <PropulseLogoSVG />
          </a>

          {/* Desktop Navigation - Center Section */}
          <nav className="hidden md:flex absolute inset-0 justify-center items-center pointer-events-none">
            <div className="flex space-x-2 pointer-events-auto">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-black text-base font-semibold uppercase tracking-wide px-4 py-2 rounded-full transition duration-300 hover:bg-yellow-400/50 hover:text-black hover:font-extrabold" // Updated to a brighter yellow background hover
                >
                  {item.name}
                </a>
              ))}
            </div>
          </nav>

          {/* CTA Button & Mobile Menu Button - Right Side */}
          <div className="flex items-center space-x-2 ml-auto z-10"> 
            <a
              href="#contact"
              className="hidden md:inline-flex items-center px-6 py-2 border-2 border-black text-base font-bold rounded-full text-black bg-transparent transition duration-300 ease-in-out hover:bg-black hover:text-yellow-400 transform hover:scale-105 shadow-md hover:shadow-xl" // Updated hover text color to match new gold
            >
              Let's Work
            </a>

            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-full text-black hover:bg-yellow-100 transition duration-200" // Updated mobile hover color
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={`md:hidden ${isOpen ? 'block' : 'hidden'} absolute w-full bg-white shadow-2xl transition-all duration-300 ease-in-out`}
      >
        <div className="px-2 pt-2 pb-3 space-y-2 sm:px-3 flex flex-col items-center">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={toggleMenu}
              className="block px-3 py-3 text-center text-lg font-medium text-black rounded-full hover:bg-yellow-100 hover:text-black w-full transition duration-200" // Updated mobile hover color
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={toggleMenu}
            className="w-full inline-flex justify-center items-center mt-2 px-6 py-3 border-2 border-black text-lg font-bold rounded-full text-black bg-transparent transition duration-300 ease-in-out hover:bg-black hover:text-yellow-400" // Updated hover text color to match new gold
          >
            Let's Work
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
