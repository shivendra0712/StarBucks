// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import mainpageVideo2 from "../assets/videos/mainpagevideo2.mp4";

// gsap.registerPlugin(ScrollTrigger);

// const Mainscreen2 = () => {
//   const sectionRef = useRef(null);
//   const videoRef = useRef(null);
//   const textRef = useRef(null);

//   useEffect(() => {
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top 85%",
//         toggleActions: "play none none reverse",
//       },
//     });

//     // 🎥 Video Reveal
//     tl.fromTo(
//       videoRef.current,
//       { opacity: 0, y: 60, scale: 1.1 },
//       {
//         opacity: 1,
//         y: 0,
//         scale: 1,
//         duration: 2.2,
//         ease: "power2.out",
//       }
//     );

//     // 📝 Text Reveal
//     tl.fromTo(
//       textRef.current,
//       { opacity: 0, y: 60 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 1.8,
//         ease: "power3.out",
//       },
//       "-=1.2"
//     );
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="w-full flex flex-col md:flex-row items-center justify-center h-auto md:h-[90vh] bg-[#006241] overflow-hidden"
//     >
//       {/* 🎥 Left Section - Video */}
//       <div
//         ref={videoRef}
//         className="w-full md:w-1/2 h-[45vh] md:h-full relative overflow-hidden"
//       >
//         <video
//           className="absolute inset-0 w-full h-full object-cover"
//           src={mainpageVideo2}
//           autoPlay
//           loop
//           muted
//           playsInline
//         ></video>
//         <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent md:from-black/30"></div>
//       </div>

//       {/* 📝 Right Section - Text Content */}
//       <div
//         ref={textRef}
//         className="w-full md:w-1/2 flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-12 py-12 sm:py-16 md:py-20 text-white bg-[#07402b]"
//       >
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-5 md:mb-6 leading-tight tracking-tight">
//           Thank you, veterans
//         </h2>

//         <p className="text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-8 md:mb-10 opacity-90">
//           On Veterans Day, veterans, military service members, and military spouses
//           receive a free tall brewed coffee. We’re proud to support military communities,
//           donating to Wounded Warrior Project® and the USO.*
//         </p>

//         <button className="border border-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base md:text-lg font-semibold hover:bg-white hover:text-[#006241] transition-all duration-500 ease-in-out shadow-md hover:shadow-lg">
//           Find a store
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Mainscreen2;

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpageVideo2 from "../assets/videos/mainpagevideo2.mp4";
gsap.registerPlugin(ScrollTrigger);

const Mainscreen2 = () => {
  const sectionRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const textRef = useRef(null);

  console.log(mainpageVideo2)

  useEffect(() => {
  const section = sectionRef.current;
  const videoWrapper = videoWrapperRef.current;
  const text = textRef.current;

  // ⚡ Faster, more responsive scroll animation
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 90%",   // starts earlier (when section just enters)
      end: "bottom 75%",  // tighter range for quicker playback
      scrub: 0.3,         // much faster reaction time
      toggleActions: "play none none reverse",
    },
  });

  // 🎥 Video fade & zoom — quicker and punchier
  tl.fromTo(
    videoWrapper,
    { opacity: 0, scale: 1.08, x: -30 },
    {
      opacity: 1,
      scale: 1,
      x: 0,
      duration: 0.7,
      ease: "power2.out",
    }
  );

  // 📝 Text fade-in — much faster and synced
  tl.fromTo(
    text,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power3.out",
    },
    "-=0.5" // overlaps earlier for instant feel
  );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}, []);


  return (
    <section
      ref={sectionRef}
      className="w-full flex flex-col md:flex-row items-center justify-center min-h-screen bg-black overflow-hidden text-white"
    >
      {/* 🎥 Left Section - Video */}
      <div
  ref={videoWrapperRef}
 className="w-full md:w-1/2 h-[50vh] md:h-screen bg-black relative overflow-hidden "
>
  <video
    className="absolute inset-0 w-full h-full object-cover"
    src={mainpageVideo2}
    autoPlay
    loop
    muted
    playsInline
  ></video>
  <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
</div>

      {/* 📝 Right Section - Text Content */}
      <div className="w-full md:w-1/2 h-screen flex justify-center items-center  bg-[#07402b]">
        <div
        ref={textRef}
        className="w-full h-[80%] flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-12 py-12 sm:py-16 md:py-20 bg-[#07402b]"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-5 md:mb-6 leading-tight tracking-tight">
          Thank you, veterans
        </h2>

        <p className="text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-8 md:mb-10 opacity-90">
          On Veterans Day, veterans, military service members, and military
          spouses receive a free tall brewed coffee. We’re proud to support
          military communities, donating to Wounded Warrior Project® and the
          USO.*
        </p>

        <button className="border border-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base md:text-lg font-semibold hover:bg-white hover:text-[#006241] transition-all duration-500 ease-in-out shadow-md hover:shadow-lg">
          Find a store
        </button>
      </div>
      </div>
    </section>
  );
};

export default Mainscreen2;
