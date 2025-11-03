import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Palette,
  Target,
  TrendingUp,
  Globe,
  PenTool,
  Share2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: <Target className="w-10 h-10 text-pink-600" />,
    title: "Brand Strategy",
    desc: "We build strategies that align vision with growth, giving your brand a purpose that lasts.",
  },
  {
    icon: <Palette className="w-10 h-10 text-blue-500" />,
    title: "Creative Design",
    desc: "Our design team crafts visuals that inspire emotion and connect deeply with your audience.",
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-green-500" />,
    title: "Digital Marketing",
    desc: "We turn ideas into measurable results through powerful data-driven marketing campaigns.",
  },
  {
    icon: <PenTool className="w-10 h-10 text-yellow-500" />,
    title: "Content Strategy",
    desc: "We tell stories that resonate — blending creativity and clarity to build strong brand voices.",
  },
  {
    icon: <Globe className="w-10 h-10 text-purple-500" />,
    title: "UI / UX Direction",
    desc: "Creating seamless experiences that engage, convert, and delight across all platforms.",
  },
  {
    icon: <Share2 className="w-10 h-10 text-red-500" />,
    title: "Social Media Growth",
    desc: "Boosting online presence through strategy, consistency, and creative engagement.",
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const orbRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate service cards on scroll
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // Floating motion for background orbs
      orbRefs.current.forEach((orb, i) => {
        gsap.to(orb, {
          y: i % 2 === 0 ? 20 : -20,
          x: i % 2 === 0 ? -15 : 15,
          duration: 6 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 px-6 sm:px-10 lg:px-16 overflow-hidden font-[Poppins]"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f8f9fb 40%, #f3f4f6 100%)",
      }}
    >
      {/* Background floating orbs */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (orbRefs.current[i] = el)}
          className="absolute w-40 h-40 rounded-full opacity-20 bg-gradient-to-tr from-pink-300 via-blue-300 to-purple-300 blur-3xl pointer-events-none"
          style={{
            top: `${10 + i * 15}%`,
            left: `${5 + i * 20}%`,
          }}
        ></div>
      ))}

      {/* Section Title */}
      <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
        <h2 className="font-[Playfair Display] text-4xl sm:text-5xl font-semibold text-gray-900 mb-4">
          Services That Build Brands People Love
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We provide complete marketing solutions — combining strategy, design,
          and technology to create lasting impact and measurable growth.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto relative z-10">
        {services.map((service, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="relative p-8 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Glowing accent */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-pink-300 via-blue-300 to-purple-300 opacity-10 blur-2xl pointer-events-none"></div>

            <div className="mb-4 flex justify-center relative z-10">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 relative z-10">
              {service.title}
            </h3>
            <p className="text-gray-600 text-base leading-relaxed relative z-10">
              {service.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Services;