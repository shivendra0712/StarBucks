import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaSpotify,
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const sections = footer.querySelectorAll(".footer-section");
    const socials = footer.querySelector(".social-icons");
    const policies = footer.querySelector(".policy-links");
    const copyright = footer.querySelector(".copyright");

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    // ✨ Minimal scroll-trigger animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: isMobile ? "top 95%" : "top 85%", // earlier trigger on mobile
        end: isMobile ? "bottom 70%" : "bottom 60%",
        toggleActions: "play none none reverse",
        once: true,
      },
      defaults: { duration: 0.6, ease: "power2.out" },
    });

    tl.from(sections, { y: isMobile ? 20 : 40, opacity: 0, stagger: 0.15 })
      .from(socials, { y: isMobile ? 15 : 30, opacity: 0 }, "-=0.3")
      .from(policies, { y: isMobile ? 10 : 20, opacity: 0 }, "-=0.2")
      .from(copyright, { opacity: 0, y: isMobile ? 5 : 10 }, "-=0.2");

    tlRef.current = tl;

    return () => {
      tlRef.current?.scrollTrigger?.kill();
      tlRef.current?.kill();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[#0d0d0d] text-gray-300 px-6 sm:px-10 overflow-hidden"
    >
      <hr className="border-gray-700" />

      {/* TOP LINKS */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 
                   grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 
                   gap-8 text-center sm:text-left footer-section"
      >
        <div>
          <h3 className="font-semibold mb-3 text-lg text-white">About Us</h3>
          <ul className="space-y-1 text-sm">
            <li>Our Company</li>
            <li>Our Coffee</li>
            <li>About Starbucks</li>
            <li>Starbucks Archive</li>
            <li>Investor Relations</li>
            <li>Customer Service</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-lg text-white">Careers</h3>
          <ul className="space-y-1 text-sm">
            <li>Culture and Values</li>
            <li>Belonging at Starbucks</li>
            <li>College Achievement Plan</li>
            <li>Alumni Community</li>
            <li>U.S. Careers</li>
            <li>International Careers</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-lg text-white">Social Impact</h3>
          <ul className="space-y-1 text-sm">
            <li>Communities</li>
            <li>Starbucks Foundation</li>
            <li>Sustainability</li>
            <li>Environmental & Social Impact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-lg text-white">
            For Business Partners
          </h3>
          <ul className="space-y-1 text-sm">
            <li>Landlord Support Center</li>
            <li>Suppliers</li>
            <li>Corporate Gift Card Sales</li>
            <li>Office and Foodservice Coffee</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-lg text-white">
            Order and Pick Up
          </h3>
          <ul className="space-y-1 text-sm">
            <li>Order on the App</li>
            <li>Order on the Web</li>
            <li>Delivery</li>
            <li>Order and Pick Up Options</li>
            <li>Explore and Find Coffee for Home</li>
          </ul>
        </div>
      </div>

      <hr className="border-gray-700 my-3 sm:my-4" />

      {/* SOCIAL ICONS */}
      <div className="flex justify-center flex-wrap gap-5 sm:space-x-6 py-4 social-icons">
        {[FaSpotify, FaFacebookF, FaPinterestP, FaInstagram, FaYoutube, FaXTwitter].map(
          (Icon, i) => (
            <Icon
              key={i}
              size={22}
              className="text-gray-300 hover:text-green-400 transition-all duration-300 hover:scale-110"
            />
          )
        )}
      </div>

      {/* POLICY LINKS */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white py-3 px-4 sm:px-6 policy-links">
        <span>Privacy Notice</span>
        <span>Consumer Health Privacy Notice</span>
        <span>Terms of Use</span>
        <span>Do Not Sell or Share My Personal Info</span>
        <span>CA Supply Chain Act</span>
        <span>Accessibility</span>
        <span>Cookie Preferences</span>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-[11px] sm:text-xs text-gray-500 pb-6 copyright">
        © 2025 Starbucks Coffee Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
