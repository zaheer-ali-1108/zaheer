"use client";

import React from "react";

export default function Marquee() {
  const items = [
    "NEXT.JS",
    "REACT",
    "NODE.JS",
    "MONGODB",
    "UI/UX DESIGN",
    "WEB DEVELOPMENT",
    "GRAPHIC DESIGN",
    "CREATIVE SOLUTIONS",
    "FIGMA",
    "PHOTOSHOP",
    "ILLUSTRATOR",
  ];

  return (
    <div className="relative w-full overflow-hidden bg-indigo-950 text-white py-6 border-y border-indigo-900/50 shadow-inner my-8">
      {/* Subtle overlay gradient to fade edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-indigo-950 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-indigo-950 to-transparent z-10 pointer-events-none"></div>

      <div className="flex w-full">
        {/* Track 1 */}
        <div className="animate-marquee flex items-center shrink-0 min-w-full justify-around gap-8 text-sm md:text-base font-semibold tracking-widest">
          {items.map((item, idx) => (
            <React.Fragment key={`track1-${idx}`}>
              <span className="text-indigo-200">{item}</span>
              <span className="text-indigo-500 font-bold">✦</span>
            </React.Fragment>
          ))}
        </div>

        {/* Track 2 (Identical duplicate for seamless looping) */}
        <div className="animate-marquee flex items-center shrink-0 min-w-full justify-around gap-8 text-sm md:text-base font-semibold tracking-widest" aria-hidden="true">
          {items.map((item, idx) => (
            <React.Fragment key={`track2-${idx}`}>
              <span className="text-indigo-200">{item}</span>
              <span className="text-indigo-500 font-bold">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
