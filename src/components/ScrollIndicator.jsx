import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./ScrollIndicator.css";

const ScrollIndicator = () => {
  const indicatorRef = useRef(null);

  useEffect(() => {
    const indicator = indicatorRef.current;

    // Animate on mount
    gsap.from(indicator, {
      opacity: 0,
      y: -20,
      duration: 1,
      delay: 2,
      ease: "power2.out",
    });

    // Pulse animation
    gsap.to(indicator, {
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Hide on scroll
    const handleScroll = () => {
      if (window.scrollY > 100) {
        gsap.to(indicator, {
          opacity: 0,
          duration: 0.5,
        });
      } else {
        gsap.to(indicator, {
          opacity: 1,
          duration: 0.5,
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={indicatorRef} className="scroll-indicator">
      <div className="scroll-text">SCROLL TO EXPLORE</div>
      <div className="scroll-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5V19M12 19L5 12M12 19L19 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default ScrollIndicator;
