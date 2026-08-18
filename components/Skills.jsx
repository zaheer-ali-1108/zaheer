import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiFigma,
  SiCanva
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { DiPhotoshop, DiIllustrator } from "react-icons/di";

export default function Skills() {
  const devSkills = [
    { name: "Next.js", icon: SiNextdotjs, color: "text-slate-950", shadow: "hover:shadow-slate-200/50 hover:border-slate-800" },
    { name: "React.js", icon: SiReact, color: "text-[#61DAFB]", shadow: "hover:shadow-sky-200/50 hover:border-sky-400" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]", shadow: "hover:shadow-green-200/50 hover:border-green-500" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]", shadow: "hover:shadow-emerald-200/50 hover:border-emerald-500" },
    { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]", shadow: "hover:shadow-yellow-200/50 hover:border-yellow-500" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]", shadow: "hover:shadow-cyan-200/50 hover:border-cyan-500" },
    { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]", shadow: "hover:shadow-orange-200/50 hover:border-orange-500" },
    { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]", shadow: "hover:shadow-blue-200/50 hover:border-blue-500" },
  ];

  const designSkills = [
    { name: "Figma", icon: SiFigma, color: "text-[#F24E1E]", shadow: "hover:shadow-pink-200/50 hover:border-pink-500" },
    { name: "Photoshop", icon: DiPhotoshop, color: "text-[#31A8FF]", shadow: "hover:shadow-blue-200/50 hover:border-blue-500" },
    { name: "Illustrator", icon: DiIllustrator, color: "text-[#FF9A00]", shadow: "hover:shadow-orange-200/50 hover:border-orange-500" },
    { name: "Canva", icon: SiCanva, color: "text-[#00C4CC]", shadow: "hover:shadow-teal-200/50 hover:border-teal-500" },
  ];

  const SkillCard = ({ name, icon: Icon, color, shadow }) => (
    <div className={`group flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:scale-[1.04] transition-all duration-300 cursor-pointer ${shadow}`}>
      <div className="p-3 bg-slate-50/50 rounded-xl group-hover:bg-transparent transition-colors duration-300">
        <Icon className={`text-3xl transition-all duration-300 group-hover:scale-115 ${color}`} />
      </div>
      <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-900 tracking-wide transition-colors duration-300">
        {name}
      </span>
    </div>
  );

  return (
    <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-slate-100/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Skills
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full"></div>
        </div>

        {/* Development */}
        <div className="mb-12">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span> Development
          </h3>
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {devSkills.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </div>
        </div>

        {/* Design */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span> Design & Creative
          </h3>
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-4">
            {designSkills.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}