"use client";

import { useEffect, useState, useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function SocialSidebar() {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Show sidebar when scrolling starts
      setIsVisible(true);

      // Clear the previous fade-out timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set timeout to hide sidebar after 2 seconds of inactivity
      timeoutRef.current = setTimeout(() => {
        setIsVisible(false);
      }, 2000);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 1500);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5 transition-all duration-500 transform ${
        isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-10 pointer-events-none"
      }`}
    >
      <a
        href="mailto:za4800424@gmail.com"
        className="w-14 h-14 rounded-full shadow-lg bg-white flex items-center justify-center text-2xl hover:bg-indigo-600 hover:text-white hover:scale-110 duration-300 text-slate-800"
        title="Send Email"
      >
        <FaEnvelope />
      </a>

      <a
        href="https://github.com/zaheerali684"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full shadow-lg bg-white flex items-center justify-center text-2xl hover:bg-indigo-600 hover:text-white hover:scale-110 duration-300 text-slate-800"
        title="GitHub"
      >
        <FaGithub />
      </a>

      <a
        href="https://linkedin.com/in/zaheer-ali"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full shadow-lg bg-white flex items-center justify-center text-2xl hover:bg-indigo-600 hover:text-white hover:scale-110 duration-300 text-slate-800"
        title="LinkedIn"
      >
        <FaLinkedin />
      </a>
    </div>
  );
}