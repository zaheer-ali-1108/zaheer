"use client";

import { Download, ExternalLink, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Resume() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-slate-100/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Heading */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Curriculum Vitae
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full"></div>
            <p className="text-slate-500 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
              Explore my background, skills, and projects. You can download the print-ready PDF CV or view it in full screen.
            </p>
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <Button asChild variant="outline" className="border-indigo-200 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer text-xs sm:text-sm font-semibold">
              <a href="/images/cv.png" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <ExternalLink size={16} />
                Open Full View
              </a>
            </Button>

            <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-sm shadow-indigo-100 text-xs sm:text-sm font-semibold">
              <a href="/Zaheer-ali_Full Stack (1).pdf" download="Zaheer-ali_Full Stack.pdf" className="flex items-center gap-2">
                <Download size={16} />
                Download CV (PDF)
              </a>
            </Button>
          </div>
        </div>

        {/* CV Preview Area */}
        <div className="flex justify-center mt-12">
          <div className="relative w-full max-w-4xl bg-slate-50/50 p-4 sm:p-8 rounded-3xl border border-slate-100 shadow-inner flex justify-center">
            <div className="relative w-full max-w-2xl bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200/60 transition-all duration-300 hover:shadow-2xl">
              <img
                src="/images/cv.png"
                alt="Zaheer Ali CV Preview"
                className="w-full h-auto object-contain select-none"
                draggable={false}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
