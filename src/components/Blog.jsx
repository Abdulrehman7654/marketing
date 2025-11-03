import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const cardsRef = useRef([]);

  const blogs = [
    {
      id: 1,
      title: "The Future of Digital Marketing",
      date: "Oct 10, 2025",
      description:
        "Explore the latest trends shaping digital marketing — from AI-powered campaigns to hyper-personalization and predictive content strategy.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      title: "Creative Campaigns That Convert",
      date: "Oct 05, 2025",
      description:
        "Discover how emotion, storytelling, and data-driven creativity combine to boost brand conversions and audience loyalty.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      title: "Design Thinking in Modern Branding",
      date: "Sep 28, 2025",
      description:
        "Learn how design thinking helps brands craft meaningful experiences that truly resonate with their audience and values.",
      image:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      title: "Social Media Strategy in 2025",
      date: "Sep 15, 2025",
      description:
        "See how next-gen social strategies use AI insights, micro-moments, and authentic storytelling to grow communities fast.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    },
  ];

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 70 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#blog",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      id="blog"
      className="py-24 px-6 sm:px-10 lg:px-16 bg-[#f9fafb] font-[Inter]"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-4">
          Insights & Inspiration
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore our thoughts, ideas, and creative journeys shaping the world
          of modern marketing.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {blogs.map((blog, index) => (
          <div
            key={blog.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className="bg-white rounded-3xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-500 group"
          >
            <div className="relative h-60 md:h-64 lg:h-72 overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-6 text-left">
              <p className="text-sm text-gray-500 mb-2">{blog.date}</p>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                {blog.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {blog.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
