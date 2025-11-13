import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Mainscreen2 from "./Mainscreen2";
import Mainscreen3 from "./Mainscreen3";
import Mainscreen4 from "./Mainscreen4";
import Mainscreen5 from "./Mainscreen5";
import Mainscreen6 from "./Mainscreen6";
import LandingPage from "./LandingPage";

const MiddleSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = containerRef.current.querySelectorAll(".hero-part");

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
    });

    // 🎬 SECTION 1 — soft zoom-in reveal
    tl.fromTo(
      sections[0],
      { opacity: 0, scale: 1.08, y: 60 },
      { opacity: 1, scale: 1, y: 0, duration: 2.2 },
      0
    );

    // Text content reveal (MainScreen)
    tl.fromTo(
      sections[0].querySelectorAll("h1, p, button"),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.4, stagger: 0.2 },
      "-=1.2"
    );

    // Small pause (hold)
    tl.to({}, { duration: 0.5 });

    // 🎞 SECTION 2 — comes in smoothly while keeping section 1 visible
    tl.fromTo(
      sections[1],
      { opacity: 0, scale: 1.05, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 2.5 },
      "-=0.5"
    );

    // Text content reveal (Mainscreen2)
    tl.fromTo(
      sections[1].querySelectorAll("h2, p, button"),
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.6, stagger: 0.2 },
      "-=1.5"
    );

    // 🌀 RETURN MOTION — zoom back gently (to → from)
    tl.to(sections[0], {
      scale: 1.02,
      duration: 1.4,
      ease: "power1.inOut",
    });

    tl.to(sections[1], {
      scale: 1.02,
      duration: 1.4,
      ease: "power1.inOut",
    }, "-=1.2");

    // Now both sections remain visible
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full min-h-screen flex flex-col gap-0 bg-black text-white overflow-hidden"
    >
      {/* 🎥 First Hero Section */}
      <div className="hero-part">
        <LandingPage />
      </div>

      {/* 🪄 Second Hero Section */}
      <div className="hero-part ">
        <Mainscreen2 />
      </div>

       <div className="hero-part ">
        <Mainscreen3 />
      </div>

       <div className="hero-part ">
        <Mainscreen4 />
      </div>

      <div className="hero-part ">
        <Mainscreen5 />
      </div>

      <div className="hero-part ">
        <Mainscreen6 />
      </div>
    </section>
  );
};

export default MiddleSection;






