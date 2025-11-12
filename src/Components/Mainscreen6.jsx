import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainpagevideo6 from "../assets/videos/mainpagevideo6.mp4";

gsap.registerPlugin(ScrollTrigger);

const Mainscreen6 = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const footnoteRef = useRef(null);
  const tlRef = useRef(null); // 🧠 local timeline ref

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const text = textRef.current;
    const footnote = footnoteRef.current;

    // 🧠 Local timeline — not affecting other triggers
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        end: "bottom 40%",
        scrub: 1.3,
        toggleActions: "play none none reverse",
        once: true,
      },
    });

    // 🎥 Video fade + zoom reveal
    tl.fromTo(
      video,
      { opacity: 0.2, scale: 1.1 },
      {
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: "power3.out",
      }
    )

      // ✨ Text content slide-in + fade
      .fromTo(
        text.querySelectorAll("h2, p"),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=1.4"
      )

      // 🟢 Button bounce in
      .fromTo(
        text.querySelector("button"),
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.8"
      )

      // 📜 Footnotes soft fade-up
      .fromTo(
        footnote.querySelectorAll("p"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power2.out",
        },
        ">-0.5"
      );

    // Save timeline ref
    tlRef.current = tl;

    // ✅ Cleanup only its own ScrollTrigger
    return () => {
      tlRef.current?.scrollTrigger?.kill();
      tlRef.current?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col bg-black overflow-hidden"
    >
      {/* MAIN CONTENT */}
      <div className="flex flex-col md:flex-row items-center justify-center flex-grow">
        {/* LEFT VIDEO SECTION */}
        <div
          ref={videoRef}
          className="w-full md:w-1/2 bg-black flex justify-center items-center"
        >
          <video
            src={mainpagevideo6}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div
          ref={textRef}
          className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start px-8 py-14 md:py-0 text-center md:text-left"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Our gift to you
          </h2>
          <p className="text-lg text-white mb-6 leading-relaxed max-w-md">
            Make the season merrier with a{" "}
            <span className="font-bold">free handcrafted drink</span> with
            purchase. It’s our treat during your first week as a Starbucks®
            Rewards member.
          </p>
          <button className="bg-[#1e3932] text-white font-semibold px-6 py-2 rounded-full hover:bg-[#2c544c] transition-all duration-300">
            Join now
          </button>
        </div>
      </div>

      {/* FOOTNOTES FIXED AT BOTTOM */}
      <div
        ref={footnoteRef}
        className="bottom-0 left-0 w-full bg-black text-gray-200 text-center px-6 text-sm shadow-md space-y-3 mb-10"
      >
        <p>
          *Valid 11/11/25. Excludes mobile and delivery orders. Excludes Nitro
          Cold Brew and Cold Brew. Limit one per customer.
        </p>
        <p className="w-[70%] mx-auto mt-7">
          **Valid for new Starbucks Rewards members for 7 days from sign up.
          Coupon will be available in the offers tab of your Starbucks app
          following sign up and may take up to 48 hours to arrive. Good at
          participating U.S. stores for a handcrafted menu-sized beverage ($8
          max value) with qualifying purchase. Qualifying purchase excludes
          alcohol, Starbucks Card and Starbucks Cards reloads. Limit one. Cannot
          be combined with other offers or discounts. Excludes delivery
          services. Sign up by 1/5/2026.
        </p>
      </div>
    </section>
  );
};

export default Mainscreen6;
