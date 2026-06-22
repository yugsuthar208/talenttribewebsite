"use client";

import React, { useEffect, useRef, ReactNode } from "react";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange" | "gold" | "rainbow";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
  style?: React.CSSProperties;
}

const glowColorMap = {
  blue: { base: 220, spread: 50 },
  purple: { base: 280, spread: 100 },
  green: { base: 96, spread: 20 },     // Sage green
  red: { base: 0, spread: 50 },
  orange: { base: 18, spread: 20 },    // Terracotta orange
  gold: { base: 38, spread: 20 },       // Yellow gold
  rainbow: { base: 0, spread: 360 }    // Full spectrum sweep
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96"
};

const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  className = "", 
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = false,
  style,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      const { clientX: x, clientY: y } = e;
      
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        // Mouse coordinate relative to the card's viewport coordinate
        const localX = x - rect.left;
        const localY = y - rect.top;
        cardRef.current.style.setProperty("--x", localX.toFixed(2));
        cardRef.current.style.setProperty("--xp", (localX / rect.width).toFixed(2));
        cardRef.current.style.setProperty("--y", localY.toFixed(2));
        cardRef.current.style.setProperty("--yp", (localY / rect.height).toFixed(2));
      }
    };

    document.addEventListener("pointermove", syncPointer);
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const getSizeClasses = () => {
    if (customSize) {
      return "";
    }
    return sizeMap[size];
  };

  const getInlineStyles = () => {
    const baseStyles: React.CSSProperties & Record<string, string | number> = {
      "--base": base,
      "--spread": spread,
      "--radius": "24", // matches rounded-3xl
      "--border": "1.5",
      "--backdrop": "var(--brand-base)",
      "--backup-border": "rgba(43, 36, 32, 0.08)", // brand-ink with opacity
      "--size": "250",
      "--outer": "1",
      "--border-size": "calc(var(--border, 2) * 1px)",
      "--spotlight-size": "calc(var(--size, 150) * 1px)",
      "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0) * 0.7) + (var(--yp, 0) * var(--spread, 0) * 0.3))",
      "--bg-spot-opacity": "0.06",
      "--border-spot-opacity": "0.35",
      "--border-light-opacity": "0.2",
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) 90% 60% / var(--bg-spot-opacity, 0.06)), transparent
      )`,
      backgroundColor: "var(--backdrop, transparent)",
      backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
      backgroundPosition: "50% 50%",
      backgroundAttachment: "scroll", // scroll is safer than fixed inside nested transforms
      border: "var(--border-size) solid var(--backup-border)",
      position: "relative",
      touchAction: "none"
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === "number" ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === "number" ? `${height}px` : height;
    }

    return {
      ...baseStyles,
      ...style
    };
  };

  const beforeAfterStyles = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: calc(var(--radius) * 1px);
      background-attachment: scroll;
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
      -webkit-mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      -webkit-mask-clip: padding-box, border-box;
      -webkit-mask-composite: source-in, xor;
    }
    
    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) 90% 55% / var(--border-spot-opacity, 0.35)), transparent 100%
      );
      filter: brightness(1.5);
    }
    
    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 0.2)), transparent 100%
      );
    }
    
    [data-glow] [data-glow] {
      position: absolute;
      inset: 0;
      will-change: filter;
      opacity: var(--outer, 1);
      border-radius: calc(var(--radius) * 1px);
      border-width: calc(var(--border-size) * 20);
      filter: blur(calc(var(--border-size) * 10));
      background: none;
      pointer-events: none;
      border: none;
    }
    
    [data-glow] > [data-glow]::before {
      inset: -10px;
      border-width: 10px;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: beforeAfterStyles }} />
      <div
        ref={cardRef}
        data-glow
        style={getInlineStyles()}
        className={`
          ${getSizeClasses()}
          ${!customSize ? "aspect-[3/4] grid grid-rows-[1fr_auto] p-4 gap-4" : ""}
          rounded-3xl 
          relative 
          backdrop-blur-[5px]
          ${className}
        `}
        {...props}
      >
        <div ref={innerRef} data-glow></div>
        {children}
      </div>
    </>
  );
};

export { GlowCard };
