"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Hero() {
  const fullText = "Zaheer Ali";
  const [text, setText] = useState("");

  // ✅ Lightweight typing effect
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      i++;
      setText(fullText.substring(0, i));

      if (i === fullText.length) clearInterval(interval);
    }, 140);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-[#FAFBFC] overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">

      <div className="max-w-6xl mx-auto px-6 sm:px-8 w-full">

        {/* MOBILE & TABLET LAYOUT: side-by-side header row, details stacked below */}
        <div className="flex flex-col md:hidden">
          <div className="flex items-center justify-between gap-4 mb-6">
            <motion.div initial="hidden" animate="show" variants={fadeUp} className="flex-1">
              <p className="text-indigo-600 font-mono text-xs mb-2">
                &lt;Full Stack Developer /&gt;
              </p>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                Hi, I am{" "}
                <span className="text-indigo-600 relative block xs:inline">
                  {text}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>

              <h2 className="mt-2 text-sm sm:text-base font-medium text-slate-600">
                Full Stack Dev & Designer
              </h2>
            </motion.div>

            {/* Scaled-down Profile Image */}
            <div className="relative shrink-0">
              <div className="relative w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-white shadow-lg bg-white">
                <Image
                  src="/images/zaheer.png"
                  alt="Zaheer Ali"
                  width={170}
                  height={170}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>

          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              I build modern web apps using Next.js, React, Node.js and MongoDB
              with clean UI/UX design skills.
            </p>

            <div className="flex gap-3 mt-6 flex-wrap">
              <Button asChild size="sm" className="bg-slate-900 hover:bg-indigo-600 text-xs cursor-pointer animate-none">
                <a href="#contact">Get In Touch</a>
              </Button>

              <Button asChild size="sm" variant="outline" className="text-xs cursor-pointer animate-none font-medium">
                <a href="/Zaheer-ali_Full Stack (1).pdf" download="Zaheer-ali_Full Stack.pdf">
                  Download CV
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* DESKTOP LAYOUT: standard side-by-side grid */}
        <div className="hidden md:grid grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <motion.div initial="hidden" animate="show" variants={fadeUp}>

            <p className="text-indigo-600 font-mono text-sm mb-4">
              &lt;Full Stack Developer /&gt;
            </p>

            <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 leading-tight">
              Hi, I am{" "}
              <span className="text-indigo-600 relative">
                {text}
                <span className="animate-pulse">|</span>
              </span>
            </h1>

            <h2 className="mt-5 text-xl sm:text-2xl text-slate-600">
              Full Stack Developer & Graphic Designer
            </h2>

            <p className="mt-5 text-slate-600 max-w-xl">
              I build modern web apps using Next.js, React, Node.js and MongoDB
              with clean UI/UX design skills.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <Button asChild className="bg-slate-900 hover:bg-indigo-600 cursor-pointer">
                <a href="#contact">Get In Touch</a>
              </Button>

              <Button asChild variant="outline" className="cursor-pointer font-medium">
                <a href="/Zaheer-ali_Full Stack (1).pdf" download="Zaheer-ali_Full Stack.pdf">
                  Download CV
                </a>
              </Button>
            </div>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <div className="flex justify-center relative">
            <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full overflow-hidden border-4 border-white shadow-xl bg-white">
              <Image
                src="/images/zaheer.png"
                alt="Zaheer Ali"
                width={400}
                height={400}
                className="object-cover w-full h-full"
                priority
              />
            </div>

            {/* small badge annotations */}
            <div className="absolute -left-4 top-10 bg-white shadow px-3 py-2 rounded-lg text-sm font-medium text-slate-800">
              Next.js Dev
            </div>

            <div className="absolute -right-4 bottom-10 bg-white shadow px-3 py-2 rounded-lg text-sm font-medium text-slate-800">
              UI/UX Designer
            </div>
          </div>

        </div>

      </div>

      {/* scroll icon */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <ArrowDown />
      </motion.div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923109684365"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg z-50 transition-transform hover:scale-110"
      >
        <MessageCircle size={22} />
      </a>
    </section>
  );
}