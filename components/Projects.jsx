"use client";

import Image from "next/image";
import { ExternalLink, CheckCircle2, ArrowUpRight, FolderKanban } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: "01",
    title: "ShakeHub - Gourmet Beverage & Order System",
    desc: "Full-stack web application featuring interactive milkshake customization, real-time cart state, QR check-in, automated email reminders, and a rule-based chatbot.",
    tags: ["React", "Tailwind CSS", "framer motion", "shaden ui", "nodejs" , "stripe"],
    status: "Completed",
    accent: "#534AB7",
    image: "/images/shake.png", // Attached shake image - fills entire media area 100%!
    link: "https://shakesshop.netlify.app/",
    demoText: "Live Demo",
  },
  {
    id: "02",
    title: "Desi food corner",
    desc: "Intelligent scheduling platform with conflict detection, real-time notification alerts, calendar integration, and automated attendee check-ins.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS" , "stripe"],
    status: "Completed",
    accent: "#0F6E56",
    image: "/images/desifood.png",
    link: "https://desi-food-two.vercel.app/",
    demoText: "Live Demo",
  },
  {
    id: "03",
    title: "APEX presentation",
    desc: "Comprehensive fitness management platform with workout analytics, class scheduling calendar, membership tier tracking, and an intuitive user dashboard.",
    tags: ["React", "Tailwind CSS", "Framer Motion",],
    status: "completed",
    accent: "#185FA5",
    image: "/images/apex.png",
    link: "https://apexpresentation.netlify.app/",
    demoText: "Live Demo",
  },
  {
    id: "04",
    title: "Expense trecker",
    desc: "Professional presentation software engine with smooth slide transitions, interactive timeline controls, rich slide templates, and export features.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Netlify"],
    status: "Completed",
    accent: "#BA7517",
    image: "/images/expense.png",
    link: "https://frontend-mu-one-21.vercel.app/",
    demoText: "Live Demo",
  },
];

export default function Projects() {
  return (
    <section className="py-16 md:py-24 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold tracking-wide uppercase mb-3">
            <FolderKanban className="w-3.5 h-3.5" />
            Featured Projects
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Projects
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full" />
          <p className="text-slate-500 mt-3 text-sm sm:text-base max-w-xl">
            Scroll down to explore my latest client and full-stack web applications.
          </p>
        </div>

        {/* Stacked Shadcn Cards */}
        <div className="relative flex flex-col gap-8 pb-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="sticky transition-all duration-300"
              style={{
                top: `calc(4.5rem + ${index * 1.25}rem)`,
                zIndex: index + 1,
              }}
            >
              <Card className="group overflow-hidden border border-slate-200/90 bg-white shadow-md hover:shadow-2xl transition-all duration-300">
                {/* Top Accent Line */}
                <div
                  className="h-1.5 w-full transition-all duration-300"
                  style={{ background: project.accent }}
                />

                {/* Media Container - Full-bleed Image filling 100% of the area */}
                <div className="relative w-full h-56 sm:h-72 md:h-80 overflow-hidden bg-slate-900 border-b border-slate-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Gentle gradient contrast at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Shadcn Card Header */}
                <CardHeader className="p-5 sm:p-6 pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-300 group-hover:text-indigo-600/30 transition-colors">
                      {project.id}
                    </span>

                    <Badge
                      variant={
                        project.status === "Completed" ? "success" : "warning"
                      }
                      className="gap-1 px-3 py-1 font-semibold"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {project.status}
                    </Badge>
                  </div>

                  <CardTitle className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                    {project.title}
                  </CardTitle>

                  <CardDescription className="text-slate-600 text-sm sm:text-base leading-relaxed mt-1">
                    {project.desc}
                  </CardDescription>
                </CardHeader>

                {/* Shadcn Card Content (Tags) */}
                <CardContent className="px-5 sm:px-6 py-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="bg-slate-50 text-slate-700 border-slate-200/80 px-3 py-1 text-xs font-medium hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                {/* Shadcn Card Footer (Action Links) */}
                <CardFooter className="px-5 sm:px-6 py-4 pt-3 flex items-center justify-between border-t border-slate-100">
                  <span className="text-xs text-slate-400 font-medium hidden sm:inline-block">
                    Full Stack Web Application
                  </span>

                  {project.link && project.link !== "#" ? (
                    <Button
                      asChild
                      size="sm"
                      className="text-white font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
                      style={{ background: project.accent }}
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <span>{project.demoText}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled
                      className="text-slate-400 border-slate-200 bg-slate-50"
                    >
                      System Showcase
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}




