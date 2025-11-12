// import React from "react";
// import mainpagevideo5 from "../assets/videos/mainpagevideo5.mp4";

// const Mainscreen5 = () => {
//   return (
//     <section className="flex flex-col md:flex-row w-full min-h-screen bg-[#a61e2975] text-white overflow-hidden">
//       {/* Left Section - Text */}
//       <div className="flex flex-col justify-center items-center md:items-start w-full md:w-1/2 px-8 py-16 text-center md:text-left">
//         <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
//           Make it nondairy. <br /> No extra charge.
//         </h1>
//         <p className="text-lg text-gray-200 mb-8 max-w-md">
//           Enjoy your favorite holiday beverage or other drink of your choice
//           with nondairy milk. Choose from oat, almond, coconut, or soy—at no
//           additional charge.
//         </p>
//         <button className="border-2 border-white px-6 py-2 rounded-full text-white font-semibold hover:bg-white hover:text-[#a61e2a] transition-all duration-300">
//           Order now
//         </button>
//       </div>

//       {/* Right Section - Video */}
//       <div className="w-full md:w-1/2 flex justify-center items-center bg-[#f8f8f8]">
//         <video
//           src={mainpagevideo5}
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="w-full h-full object-cover md:rounded-none rounded-t-3xl md:rounded-none"
//         />
//       </div>
//     </section>
//   );
// };

// export default Mainscreen5;




import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpagevideo5 from "../assets/videos/mainpagevideo5.mp4";

gsap.registerPlugin(ScrollTrigger);

const Mainscreen5 = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const video = videoRef.current;

    // ✨ Create buttery scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",   // begins before it fully appears
        end: "bottom 40%",  // ends smoothly before full exit
        scrub: 1.3,         // ties animation to scroll motion
      },
    });

    // 📝 Text - from left → to center → fade out
    tl.fromTo(
      text,
      { opacity: 0, x: -120 },
      {
        opacity: 1,
        x: 0,
        duration: 1.6,
        ease: "power3.out",
      }
    );

    // 🎥 Video - from right → to center → fade out
    tl.fromTo(
      video,
      { opacity: 0, x: 120, scale: 1.1, filter: "brightness(0.7)" },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        filter: "brightness(1)",
        duration: 2,
        ease: "power2.out",
      },
      "-=1.4"
    );

    // 🌀 Exit animation - both fade & drift up slightly
    tl.to(
      [video, text],
      {
        opacity: 0,
        y: -60,
        scale: 1.05,
        duration: 1.5,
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
      className="flex flex-col md:flex-row w-full min-h-screen bg-[#a61e2975] text-white overflow-hidden"
    >
      {/* Left Section - Text */}
      <div
        ref={textRef}
        className="flex flex-col justify-center items-center md:items-start w-full md:w-1/2 px-8 py-16 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Make it nondairy. <br /> No extra charge.
        </h1>
        <p className="text-lg text-gray-200 mb-8 max-w-md">
          Enjoy your favorite holiday beverage or other drink of your choice
          with nondairy milk. Choose from oat, almond, coconut, or soy—at no
          additional charge.
        </p>
        <button className="border-2 border-white px-6 py-2 rounded-full text-white font-semibold hover:bg-white hover:text-[#a61e2a] transition-all duration-300">
          Order now
        </button>
      </div>

      {/* Right Section - Video */}
      <div
        ref={videoRef}
        className="w-full md:w-1/2 flex justify-center items-center bg-[#f8f8f8]"
      >
        <video
          src={mainpagevideo5}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover md:rounded-none rounded-t-3xl md:rounded-none"
        />
      </div>
    </section>
  );
};

export default Mainscreen5;
