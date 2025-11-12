// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import mainpageVideo from "../assets/videos/mainpagevideo.mp4";

// const MainScreen = () => {
//   const videoRef = useRef(null);
//   const contentRef = useRef(null);
//   const overlayRef = useRef(null);

//   useEffect(() => {
//     const tl = gsap.timeline();

//     // 🎥 Video cinematic fade-in + slow zoom (Rolex style)
//     tl.fromTo(
//       videoRef.current,
//       { opacity: 0, scale: 1.2 },
//       { opacity: 1, scale: 1, duration: 3, ease: "power2.out" }
//     );

//     // 🌫️ Overlay soft fade (like camera exposure)
//     tl.fromTo(
//       overlayRef.current,
//       { opacity: 0.7 },
//       { opacity: 0.4, duration: 2.5, ease: "power1.out" },
//       "-=2"
//     );

//     // ✨ Text reveal slightly after video starts
//     tl.fromTo(
//       contentRef.current,
//       { opacity: 0, y: 50 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 1.5,
//         ease: "power3.out",
//       },
//       "-=1"
//     );
//   }, []);

//   return (
//     <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-black">
//       {/* 🎬 Background Video */}
//       <video
//         ref={videoRef}
//         className="absolute inset-0 w-full h-full object-cover animate-rolex-zoom"
//         src={mainpageVideo}
//         autoPlay
//         loop
//         muted
//         playsInline
//       ></video>

//       {/* 🌫️ Overlay Gradient */}
//       <div
//         ref={overlayRef}
//         className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60"
//       ></div>

//       {/* ✨ Content Layer */}
//       <div ref={contentRef} className="relative z-10 text-center text-white px-6">
//         <h1 className="text-3xl md:text-5xl font-bold tracking-tight drop-shadow-lg uppercase">
//           Crafted with Passion, Served with Love
//         </h1>
//         <button className="mt-6 border border-white px-8 py-2 rounded-full text-lg font-semibold tracking-wide hover:bg-white hover:text-black transition-all duration-500">
//           Discover More
//         </button>
//       </div>
//     </section>
//   );
// };

// export default MainScreen;





import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpageVideo from "../assets/videos/mainpagevideo.mp4";

gsap.registerPlugin(ScrollTrigger);

const MainScreen = () => {
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const overlayRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    const overlay = overlayRef.current;

    // kill previous ScrollTriggers (hot reload safe)
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // 🎥 SCROLL-BASED ANIMATION
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%", // pin duration (1 viewport height)
        scrub: 1.2, // buttery smooth scrub
        
      },
    });

    // 🟢 Video fade + zoom
    tl.fromTo(
      video,
      { opacity: 0.9, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
    );

    // 🌫️ Overlay gradient soft transition
    tl.fromTo(
      overlay,
      { opacity: 0.8 },
      { opacity: 0.4, duration: 1.2, ease: "power1.out" },
      "<"
    );

    // ✨ Text reveal synced to scroll — starts earlier
tl.fromTo(
  content,
  { y: 50, opacity: 0 },
  {
    y: 20,
    opacity: 1,
    duration: 1.2,
    ease: "power3.out",
  },
  "-=1.5" // 👈 reveal starts earlier, overlaps video fade more
).to(
  content,
  {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power2.inOut",
  },
  ">" // same — fade out as scroll ends
);


    // cleanup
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
      {/* 🎬 Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={mainpageVideo}
        autoPlay
        loop
        muted
        playsInline
      ></video>

      {/* 🌫️ Overlay Gradient */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"
      ></div>

      {/* ✨ Content Layer */}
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

export default MainScreen;
