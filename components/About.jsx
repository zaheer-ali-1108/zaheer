export default function About() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-slate-100/80">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

      {/* Heading */}
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
          About Me
        </h2>
        <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="space-y-6 text-slate-600 leading-8 text-lg">

        <p>
          I'm <span className="text-slate-900 font-medium">Zaheer Ali</span>, a Full Stack Developer
          and Graphic Designer based in Pakistan. I build modern, responsive web applications and
          design clean UI/UX — bringing both technical precision and creative vision to every project.
        </p>

        <p>
          On the development side, I work with{" "}
          <span className="text-slate-900 font-medium">Next.js, React, Node.js, and MongoDB</span> to
          build fast, scalable digital products. On the design side, I craft professional interfaces
          using <span className="text-slate-900 font-medium">Figma, Photoshop, and Illustrator</span>{" "}
          — making sure every pixel serves a purpose.
        </p>

        <p>
          My goal is simple: deliver real-world solutions that look great, load fast, and genuinely
          work for the people using them. Whether you need a web app built from scratch or a brand
          identity that stands out — I bring both skill sets to the table.
        </p>

      </div>

      {/* Skills */}
      <div className="mt-10 flex flex-wrap gap-3">
        {["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS", "PHP", "MySQL", "Figma", "Photoshop"].map((skill, i) => (
          <span
            key={i}
            className="text-sm px-3 py-1 border rounded-full text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>

      </div>
    </section>
  );
}