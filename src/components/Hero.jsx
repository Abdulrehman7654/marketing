import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import heroVideo from "../assets/hero-video.mp4";   // 🎥 your cinematic video
import heroMusic from "../assets/hero-audio.mp3";   // 🎵 your background music

const ROYAL_NAVY_BLUE = "#001F54";

const Hero = () => {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const visualRef = useRef(null);
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [iconVisible, setIconVisible] = useState(true);

  // 🟢 GSAP text animation
  useEffect(() => {
    const animateText = (ref, delay = 0) => {
      const el = ref.current;
      const words = el.innerText.split(" ");
      const wrapped = words
        .map(
          (word) =>
            `<span class='word inline-block mr-2'>${
              word
                .split("")
                .map(
                  (char) =>
                    `<span class='letter inline-block opacity-0 translate-y-[30px]'>${char}</span>`
                )
                .join("")
            }</span>`
        )
        .join(" ");
      el.innerHTML = wrapped;

      gsap.to(ref.current.querySelectorAll(".letter"), {
        opacity: 1,
        y: 0,
        duration: 1.3,
        ease: "power3.out",
        stagger: 0.025,
        delay,
      });
    };

    animateText(line1Ref, 0);
    animateText(line2Ref, 0.8);
    animateText(subtitleRef, 1.6);

    gsap.fromTo(
      visualRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 2.2 }
    );
  }, []);

  // 🎵 Handle mute/unmute
  const toggleMute = () => {
    const audio = audioRef.current;
    if (isMuted) {
      audio.volume = 0.4;
      audio.play();
    } else {
      audio.pause();
    }
    setIsMuted(!isMuted);
    setIconVisible(false);
    setTimeout(() => setIconVisible(true), 300); // re-fade icon
  };

  return (
    <section className="bg-white min-h-[90vh] pt-28 pb-16 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* 🖋 Text Section */}
          <div className="text-left">
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-black"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span ref={line1Ref} className="block">
                We Tell Your Story —
              </span>
              <span
                ref={line2Ref}
                className="block italic font-normal text-gray-800"
              >
                The Way It Deserves to Be Told
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg sm:text-xl text-gray-600 mb-10 max-w-xl leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              From strategy to storytelling — we handle every part of your brand’s
              journey, crafting marketing that connects, converts, and inspires
              lasting growth.
            </p>

            <a
              href="#services"
              className="inline-flex items-center px-10 py-4 border-2 text-lg font-semibold rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-md hover:shadow-xl"
              style={{
                color: ROYAL_NAVY_BLUE,
                borderColor: ROYAL_NAVY_BLUE,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Explore Services
            </a>
          </div>

          {/* 🎥 Video Section */}
          <div
            ref={visualRef}
            className="md:col-span-1 flex justify-center md:justify-end mt-12 md:mt-0 relative"
          >
            <div className="relative w-full max-w-md h-80 rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100 group">
              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-all duration-500"></div>
             

              {/* 🔇/🔊 Button (bottom-right corner with fade) */}
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
                title={isMuted ? "Unmute" : "Mute"}
                style={{
                  opacity: iconVisible ? 1 : 0,
                  transition: "opacity 0.4s ease-in-out",
                }}
              >
                {isMuted ? "🔇" : "🔊"}
              </button>

              <audio ref={audioRef} src={heroMusic} loop />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;