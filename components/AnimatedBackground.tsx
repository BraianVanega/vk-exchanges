"use client";

import { useEffect, useRef } from "react";

export const AnimatedBackground = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const morphRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Dynamically import GSAP
    const loadGSAP = async () => {
      const { gsap } = await import("gsap");

      const container = containerRef.current;
      const cursor = cursorRef.current;
      const morph = morphRef.current;

      if (!container || !cursor || !morph) return;

      let mouseX = 0;
      let mouseY = 0;
      let cursorX = 0;
      let cursorY = 0;
      let morphX = 0;
      let morphY = 0;

      // Mouse move handler
      const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      };

      // Animation loop
      const animate = () => {
        // Smooth cursor following
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        // Smooth morph following with delay
        morphX += (mouseX - morphX) * 0.05;
        morphY += (mouseY - morphY) * 0.05;

        // Update cursor position
        gsap.set(cursor, {
          x: cursorX - 20,
          y: cursorY - 20,
        });

        // Update morph blob position with some offset
        gsap.set(morph, {
          x: morphX - 100,
          y: morphY - 100,
        });

        requestAnimationFrame(animate);
      };

      // Add mouse move listener
      window.addEventListener("mousemove", handleMouseMove);

      // Start animation
      animate();

      // Initial morph animation
      gsap.set(morph, {
        scale: 0,
        opacity: 0,
      });

      gsap.to(morph, {
        scale: 1,
        opacity: 0.3,
        duration: 1,
        ease: "power2.out",
      });

      // Cleanup
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    };

    loadGSAP();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full bg-black overflow-hidden"
    >
      {/* Animated morph blob */}
      <div
        ref={morphRef}
        className="fixed pointer-events-none z-0 w-[200px] h-[200px] rounded-full bg-gradient-to-r from-green-400 via-green-500 to-emerald-500 blur-xl opacity-30"
        style={{
          filter: "blur(40px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Cursor follower */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-10 w-10 h-10 rounded-full bg-green-400 opacity-50"
        style={{
          filter: "blur(2px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </div>
  );
};
AnimatedBackground.displayName = "AnimatedBackground";
