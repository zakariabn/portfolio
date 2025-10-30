"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function AnimatedBgGradient() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const gradientColor =
    theme === "dark" ? "rgba(59, 130, 246, 0.4)" : "rgba(56, 189, 248, 0.4)";

  return (
    <div
      className='fixed z-10 inset-0 opacity-30 pointer-events-none transition-all duration-300'
      style={{
        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, ${gradientColor}, transparent 40%)`,
      }}
    />
  );
}
