import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Walker",
    role: "CEO, Horizon Studios",
    text: "They delivered modern, data-backed marketing with a human touch. The results exceeded expectations on every level.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Sophia Reed",
    role: "Marketing Director, NovaTech",
    text: "Our campaigns finally feel alive. Their creative direction and analytics-driven insights transformed our brand engagement.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Ethan Cole",
    role: "Founder, VisionX Agency",
    text: "A team of visionaries who truly understand digital storytelling. Their design and strategy boosted our ROI instantly.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Ava Mitchell",
    role: "Brand Manager, Lumen Co.",
    text: "The blend of creativity and marketing intelligence they bring is unmatched. Every deliverable reflects deep strategy.",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextTestimonial = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const active = testimonials[index];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-14 text-gray-900 tracking-tight">
          What Our Clients Say About Us
        </h2>

        <div
          className="relative flex items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left Arrow */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 md:-left-14 p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          {/* Glow Layer */}
          <div className="absolute w-[90%] md:w-[75%] h-[90%] bg-pink-500/10 blur-3xl rounded-[3rem] animate-pulse-glow"></div>

          {/* Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="relative bg-white shadow-2xl rounded-[3rem] px-10 py-16 md:px-20 md:py-20 max-w-5xl mx-auto border-2 border-pink-400/60 backdrop-blur-sm hover:shadow-pink-200 hover:border-pink-500 transition-all duration-700"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Quote className="absolute text-pink-500 opacity-20 top-8 left-8 w-10 h-10" />

              <p className="text-lg md:text-xl text-gray-700 italic leading-relaxed mb-12">
                “{active.text}”
              </p>

              <div className="flex items-center justify-center gap-6">
                {/* 3D Tilt Image */}
                <motion.img
                  src={active.image}
                  alt={active.name}
                  className="w-24 h-24 rounded-full ring-4 ring-pink-300 shadow-lg object-cover cursor-pointer"
                  whileHover={{
                    rotateY: 15,
                    rotateX: 10,
                    scale: 1.05,
                    transition: { duration: 0.4, ease: "easeOut" },
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                />
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{active.name}</h4>
                  <p className="text-pink-500 text-sm">{active.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Arrow */}
          <button
            onClick={nextTestimonial}
            className="absolute right-0 md:-right-14 p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Glow Animation */}
      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 3.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}