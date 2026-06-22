"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const [hoverColor, setHoverColor] = useState("bg-brand-primary/90");
  const [isVisible, setIsVisible] = useState(false);

  useGSAP(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(hover: none)").matches) return;
    
    setIsVisible(true);

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Fast, elastic following
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      // Center the cursor dot on the mouse
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look up the tree for interactive or card elements
      const interactiveEl = target.closest(
        'a, button, [role="button"], [data-cursor-label], [data-cursor-hover], .portfolio-card, .service-card, .process-card, .process-card-mobile, .tech-category, .why-card'
      ) as HTMLElement | null;
      
      if (interactiveEl) {
        setIsHovering(true);
        
        // 1. Contextual cursor color detection (Secondary/Sage for AI, Primary/Terracotta for everything else)
        const customColor = interactiveEl.getAttribute("data-cursor-color");
        const isAICard = interactiveEl.getAttribute("data-service-id") === "ai" || 
                          interactiveEl.getAttribute("id") === "ai" ||
                          interactiveEl.classList.contains("border-brand-secondary/10") ||
                          (interactiveEl.getAttribute("href") && interactiveEl.getAttribute("href")?.includes("#ai"));
        
        if (customColor === "secondary" || isAICard) {
          setHoverColor("bg-brand-secondary/90");
        } else {
          setHoverColor("bg-brand-primary/90");
        }
        
        // 2. Extract or infer the label text
        const customLabel = interactiveEl.getAttribute("data-cursor-label");
        if (customLabel) {
          setHoverLabel(customLabel);
        } else if (interactiveEl.classList.contains('portfolio-card')) {
          setHoverLabel("View");
        } else if (interactiveEl.classList.contains('service-card')) {
          setHoverLabel("Explore");
        } else if (interactiveEl.classList.contains('process-card') || interactiveEl.classList.contains('process-card-mobile')) {
          setHoverLabel("Step");
        } else if (interactiveEl.classList.contains('tech-category')) {
          setHoverLabel("Tools");
        } else if (interactiveEl.classList.contains('why-card')) {
          setHoverLabel("Why");
        } else {
          setHoverLabel(""); // Standard hover (empty terracotta/sage glass circle)
        }
      } else {
        setIsHovering(false);
        setHoverLabel("");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  });

  if (!isVisible) return null;

  return (
    <div 
      ref={cursorRef} 
      className={`fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out`}
      style={{
        width: isHovering ? "80px" : "12px",
        height: isHovering ? "80px" : "12px",
        mixBlendMode: isHovering ? "normal" : "difference", // Use normal for the glass look, diff for dot
      }}
    >
      <div 
        className={`absolute inset-0 rounded-full transition-all duration-300 ${
          isHovering 
            ? `${hoverColor} backdrop-blur-md shadow-2xl scale-100` 
            : "bg-white scale-100"
        }`}
      />
      
      <span 
        ref={cursorLabelRef}
        className={`relative z-10 text-white text-xs font-bold tracking-widest uppercase transition-opacity duration-300 ${
          isHovering && hoverLabel ? "opacity-100" : "opacity-0"
        }`}
      >
        {hoverLabel}
      </span>
    </div>
  );
}
