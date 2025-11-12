// import React, { useRef } from "react";
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import mainpagevideo3 from "../assets/videos/mainpagevideo3.mp4";

// const Mainscreen3 = () => {
//   const textRef = useRef(null);
//   const videoRef = useRef(null);

//   useGSAP(() => {
//     const tl = gsap.timeline({
//       defaults: { ease: "power3.out", duration: 0.8 },
//     });

//     tl.from(textRef.current.querySelectorAll("h2, p"), {
//       x: -50,
//       opacity: 0,
//       stagger: 0.2,
//     });

//     tl.from(
//       textRef.current.querySelector("button"),
//       {
//         scale: 0.8,
//         opacity: 0,
//         duration: 0.5,
//       },
//       "-=0.3"
//     );

//     tl.from(
//       videoRef.current,
//       {
//         opacity: 0,
//         scale: 1.1,
//         duration: 1.2,
//       },
//       "-=0.5"
//     );
//   }, []);

//   return (
//     <section
//       className="
//       w-full bg-black text-white 
//       flex flex-col-reverse md:flex-row 
//       items-center justify-between 
//       h-screen overflow-hidden"
//     >
//       {/* LEFT CONTENT (on desktop) / BOTTOM (on mobile) */}
//       <div
//         ref={textRef}
//         className="flex flex-col items-center md:items-start justify-center 
//         w-full md:w-1/2 p-10 md:p-16 text-center md:text-left pt-[60px] md:pt-0"
//       >
//         <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
//           Bring on the merry
//         </h2>

//         <p className="text-lg md:text-xl font-medium text-[#fffbea] mb-8 max-w-md">
//           Festive flavors of spiced gingerbread, sweet peppermint, rich caramel
//           and buttery sugar cookie are here to make every moment merrier.
//         </p>

//         <button className="bg-white text-[#006241] font-semibold text-base px-6 py-3 rounded-full shadow-md hover:brightness-95 transition-all hover:scale-[1.05]">
//           Order a seasonal treat
//         </button>
//       </div>

//       {/* RIGHT VIDEO (on desktop) / TOP (on mobile) */}
//       <div
//         ref={videoRef}
//         className="w-full md:w-1/2 relative flex justify-center items-center"
//       >
//         <video
//           className="w-full h-full object-cover"
//           src={mainpagevideo3}
//           autoPlay
//           muted
//           loop
//           playsInline
//         ></video>
//       </div>
//     </section>
//   );
// };

// export default Mainscreen3;




import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpagevideo3 from "../assets/videos/mainpagevideo3.mp4";

gsap.registerPlugin(ScrollTrigger);

const Mainscreen3 = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const video = videoRef.current;

    // 🎬 Smooth Scroll Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",  // triggers before it fully enters
        end: "bottom 40%", // exits earlier for smoother flow
        scrub: 1.2,        // ties scroll progress to animation
      },
    });

    // 🎥 Video Entry — subtle zoom-out + fade-in + brightening
    tl.fromTo(
      video,
      { opacity: 0.2, scale: 1.15, filter: "brightness(0.7)" },
      {
        opacity: 1,
        scale: 1,
        filter: "brightness(1)",
        duration: 2,
        ease: "power3.out",
      }
    )

      // 📝 Text Reveal — smooth lift-up + fade-in (with stagger)
      .fromTo(
        text.querySelectorAll("h2, p"),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.6,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=1.5"
      )

      // 🔘 Button pop-in with bounce
      .fromTo(
        text.querySelector("button"),
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "back.out(1.7)",
        },
        "-=1.1"
      )

      // 🌫 Exit Animation — fade + slight upward drift + zoom-in
    //   .to(
    //     [video, text],
    //     {
    //       opacity: 0,
    //       y: -90,
    //       scale: 1.05,
    //       filter: "brightness(0.5)",
    //       duration: 1.4,
    //       ease: "power2.inOut",
    //     },
    //     ">"
    //   );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-black text-white flex flex-col-reverse md:flex-row items-center justify-between h-screen overflow-hidden"
    >
      {/* LEFT CONTENT (on desktop) / BOTTOM (on mobile) */}
      <div
        ref={textRef}
        className="flex flex-col items-center md:items-start justify-center 
        w-full md:w-1/2 p-10 md:p-16 text-center md:text-left pt-[60px] md:pt-0"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Bring on the merry
        </h2>

        <p className="text-lg md:text-xl font-medium text-[#fffbea] mb-8 max-w-md">
          Festive flavors of spiced gingerbread, sweet peppermint, rich caramel
          and buttery sugar cookie are here to make every moment merrier.
        </p>

        <button className="bg-white text-[#006241] font-semibold text-base px-6 py-3 rounded-full shadow-md hover:brightness-95 transition-all hover:scale-[1.05]">
          Order a seasonal treat
        </button>
      </div>

      {/* RIGHT VIDEO (on desktop) / TOP (on mobile) */}
      <div
        ref={videoRef}
        className="w-full md:w-1/2 relative flex justify-center items-center"
      >
        <video
          className="w-full h-full object-cover"
          src={mainpagevideo3}
          autoPlay
          muted
          loop
          playsInline
        ></video>
      </div>
    </section>
  );
};

export default Mainscreen3;






