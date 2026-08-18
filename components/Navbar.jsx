"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    "home",
    "about",
    "education",
    "resume",
    "skills",
    "projects",
    "contact"
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/85 border-b border-slate-100/80">
      <div className="max-w-6xl mx-auto h-20 px-6 sm:px-8 flex items-center justify-between">
        
        <h1 
          className="text-2xl sm:text-3xl font-bold cursor-pointer" 
          onClick={() => scrollToSection("home")}
        >
          Zaheer
          <span className="text-indigo-600"> Ali</span>
        </h1>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-6 lg:gap-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className="capitalize font-medium text-slate-600 hover:text-indigo-600 hover:-translate-y-0.5 duration-200 cursor-pointer"
            >
              {link}
            </button>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-indigo-600 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile drawer (slide-down) */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-lg transition-all duration-300 transform origin-top ${
          isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-3">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className="capitalize text-left py-2.5 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all duration-200 cursor-pointer"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}