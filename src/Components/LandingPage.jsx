import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpageVideo from "../assets/videos/mainpagevideo.mp4";

gsap.registerPlugin(ScrollTrigger);

const LandingPage = () => {
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const overlayRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;

    ScrollTrigger.getAll().forEach((st) => st.kill());

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 1.2,
      },
    });

    tl.fromTo(
      video,
      { opacity: 0.9, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
    );

    tl.fromTo(
      overlay,
      { opacity: 0.8 },
      { opacity: 0.4, duration: 1.2, ease: "power1.out" },
      "<"
    );

    tl.fromTo(
      content,
      { y: 50, opacity: 0 },
      {
        y: 20,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=1.5"
    ).to(
      content,
      {
        y: -60,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      },
      ">"
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-black"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={mainpageVideo}
        autoPlay
        loop
        muted
        playsInline
      ></video>

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"
      ></div>

      <div
        ref={contentRef}
        className="relative z-10 text-center text-white px-6"
      >
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight drop-shadow-lg uppercase">
          Crafted with Passion, Served with Love
        </h1>
        <button className="mt-6 border border-white px-8 py-2 rounded-full text-lg font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-500">
          Discover More
        </button>
      </div>
    </section>
  );
};

export default LandingPage;
