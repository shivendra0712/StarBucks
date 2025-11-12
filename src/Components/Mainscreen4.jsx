// import React from "react";
// import mainpagevideo4 from "../assets/videos/mainpagevideo4.mp4";

// const Mainscreen4 = () => {
//   return (
//     <div className="flex flex-col md:flex-row items-center justify-between pb-35 h-[100%] py-8 bg-black text-white">
//       {/* Left side - Video */}
//       <div className="w-full md:w-1/2 flex justify-center items-center px-4">
//         <video
//           src={mainpagevideo4}
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="rounded-2xl shadow-lg w-full h-auto object-cover"
//         />
//       </div>

//       {/* Right side - Content */}
//       <div className="w-full md:w-1/2 p-6 text-center md:text-left">
//         <h1 className="text-3xl md:text-5xl font-bold mb-4">
//           Experience the Future
//         </h1>
//         <p className="text-lg text-gray-300 mb-6">
//           Immersive visuals and smooth transitions powered by modern design.
//           Let the experience speak for itself.
//         </p>
//         <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition-all duration-300">
//           Learn More
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Mainscreen4;










import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpagevideo4 from "../assets/videos/mainpagevideo4.mp4";

gsap.registerPlugin(ScrollTrigger);

const Mainscreen4 = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const text = textRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",   // begins slightly before visible
        end: "bottom 40%",  // ends smoothly before full scroll out
        scrub: 1.2,         // buttery scroll connection
      },
    });

    // 🎥 VIDEO: slide from left + zoom in + brighten
    tl.fromTo(
      video,
      { opacity: 0, x: -120, scale: 1.15, filter: "brightness(0.6)" },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        filter: "brightness(1)",
        duration: 2,
        ease: "power3.out",
      }
    );

    // 📝 TEXT: slide from right + fade-in
    tl.fromTo(
      text,
      { opacity: 0, x: 120 },
      {
        opacity: 1,
        x: 0,
        duration: 1.5,
        ease: "power3.out",
      },
      "-=1.4" // overlap timing with video reveal
    );

    // ✨ Exit Animation (to-from) — fade + upward drift
    tl.to(
      [video, text],
      {
        opacity: 0,
        y: -60,
        scale: 1.05,
        duration: 1.3,
        ease: "power2.inOut",
      },
      ">"
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col md:flex-row items-center justify-between py-16 md:py-24 bg-black text-white overflow-hidden"
    >
      {/* Left side - Video */}
      <div
        ref={videoRef}
        className="w-full md:w-1/2 flex justify-center items-center px-6 md:px-10"
      >
        <video
          src={mainpagevideo4}
          autoPlay
          loop
          muted
          playsInline
          className="rounded-2xl shadow-2xl w-full h-auto object-cover"
        />
      </div>

      {/* Right side - Content */}
      <div
        ref={textRef}
        className="w-full md:w-1/2 p-8 md:p-12 text-center md:text-left"
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
          Experience the Future
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
          Immersive visuals and smooth transitions powered by modern design.
          Let the experience speak for itself.
        </p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-500 hover:scale-[1.05]">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Mainscreen4;
