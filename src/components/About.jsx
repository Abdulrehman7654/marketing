import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CountUp from "react-countup";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const KPICard = ({ label, value, previous, target, trend }) => {
  const ref = useRef(null);
  const isPositive = trend === "up";
  const percentage = ((value - previous) / previous) * 100;

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={ref}
      className="p-6 bg-white/70 backdrop-blur-xl rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-transform transform hover:scale-[1.02]"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-gray-800 font-semibold text-lg">{label}</h4>
        {isPositive ? (
          <ArrowUpRight className="text-green-500" size={20} />
        ) : (
          <ArrowDownRight className="text-red-500" size={20} />
        )}
      </div>

      <h3 className="text-3xl font-bold text-gray-900 mb-2">
        <CountUp end={value} duration={2} />%
      </h3>

      <p
        className={`text-sm ${
          isPositive ? "text-green-600" : "text-red-600"
        } font-medium`}
      >
        {isPositive ? "+" : ""}
        {percentage.toFixed(1)}% vs last period
      </p>

      <p className="text-xs text-gray-500 mt-1">
        Target: {target}% | Previous: {previous}%
      </p>
    </div>
  );
};

const About = () => {
  const headingRef = useRef(null);

  useEffect(() => {
    const el = headingRef.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      }
    );
  }, []);

  const heading = "We Build Meaningful Brands Through Strategy & Storytelling";

  return (
    <section
      id="about"
      className="relative py-24 px-6 sm:px-10 lg:px-16 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #fafafa 50%, #f5f5f7 100%)",
      }}
    >
      {/* Soft decorative glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/90 via-gray-50/30 to-white/90 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div>
          <h2
            ref={headingRef}
            className="font-[Poppins] text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-snug tracking-tight"
          >
            {heading}
          </h2>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-10">
            We are a creative digital agency helping brands connect deeply with
            audiences. Our approach blends strategy, storytelling, and design —
            crafting identities that inspire trust, loyalty, and growth. From
            startups to enterprises, we turn your vision into lasting impact.
          </p>

          <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-pink-600 font-medium text-base sm:text-lg">
            <div>Brand Strategy</div>
            <div>Creative Design</div>
            <div>Marketing Growth</div>
            <div>UI/UX Direction</div>
          </div>
        </div>

        {/* Right KPI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <KPICard label="Campaign Success" value={92} previous={86} target={95} trend="up" />
          <KPICard label="Client Retention" value={88} previous={91} target={90} trend="down" />
          <KPICard label="Engagement Growth" value={74} previous={68} target={80} trend="up" />
          <KPICard label="Brand Awareness" value={81} previous={77} target={85} trend="up" />
        </div>
      </div>
    </section>
  );
};

export default About;