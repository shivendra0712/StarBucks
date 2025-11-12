import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const hoverTarget = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const speed = 0.2; // lower = smoother, higher = snappier

    // Mouse move listener
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    // Follow loop (lerp-style smooth motion)
    const followMouse = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * speed;
      pos.current.y += (mouse.current.y - pos.current.y) * speed;

      gsap.set(cursor, {
        x: pos.current.x,
        y: pos.current.y,
      });

      requestAnimationFrame(followMouse);
    };

    // Hover effect on interactive elements
    const hoverEls = document.querySelectorAll("a, button, .hover-target");

    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        hoverTarget.current = el;
        gsap.to(cursor, {
          scale: 2.5,
          opacity: 0.6,
          duration: 0.4,
          ease: "power3.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        hoverTarget.current = null;
        gsap.to(cursor, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "power3.inOut",
        });
      });
    });

    // Magnetic pull logic
    const animateMagnet = () => {
      if (hoverTarget.current) {
        const rect = hoverTarget.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (mouse.current.x - centerX) * 0.2;
        const dy = (mouse.current.y - centerY) * 0.2;

        gsap.to(cursor, {
          x: mouse.current.x - dx,
          y: mouse.current.y - dy,
          duration: 0.3,
          ease: "power3.out",
        });
      }
      requestAnimationFrame(animateMagnet);
    };

    window.addEventListener("mousemove", handleMouseMove);
    followMouse();
    animateMagnet();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 bg-white/60 rounded-full pointer-events-none mix-blend-difference z-[9999] shadow-[0_0_30px_rgba(255,255,255,0.3)]"
      style={{
        transform: "translate(-50%, -50%)",
      }}
    ></div>
  );
};

export default CustomCursor;
