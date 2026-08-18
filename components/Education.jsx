import Image from "next/image";

export default function Education() {
  return (
    <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-slate-100/85">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Heading */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Education
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full"></div>
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l border-slate-200 ml-4 md:ml-12 pl-8 md:pl-12 space-y-12 py-2">
          
          {/* UOG CARD */}
          <div className="relative group">
            
            {/* Timeline Node (Circular Logo container) */}
            <div className="absolute -left-[53px] md:-left-[69px] top-1 w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white shadow-md bg-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-indigo-500 group-hover:shadow-indigo-100">
              <div className="relative w-full h-full p-1.5 bg-slate-50 flex items-center justify-center">
                <Image
                  src="/images/University of Gujrat.png"
                  fill
                  sizes="(max-width: 768px) 40px, 56px"
                  className="object-contain p-1"
                  alt="University of Gujrat Logo"
                />
              </div>
            </div>

            {/* Details Content Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100/80 shadow-sm hover:shadow-md hover:border-slate-200/80 transition-all duration-300 max-w-3xl">
              
              {/* Year Tag */}
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 mb-3 tracking-wide">
                2022 - 2026 (Present)
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                BS Information Technology
              </h3>
              
              <p className="text-slate-500 mt-1 font-semibold text-sm sm:text-base">
                University of Gujrat
              </p>

              <p className="text-slate-400 mt-3 text-xs sm:text-sm leading-relaxed border-t border-slate-50 pt-3">
                Focusing on full stack architectures, SQL/NoSQL databases, OOP principles, and agile systems development, bridging design theory with scalable technical implementations.
              </p>

            </div>

          </div>

          {/* TEVTA CARD */}
          <div className="relative group">
            
            {/* Timeline Node */}
            <div className="absolute -left-[53px] md:-left-[69px] top-1 w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white shadow-md bg-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-indigo-500 group-hover:shadow-indigo-100">
              <div className="relative w-full h-full p-1.5 bg-slate-50 flex items-center justify-center">
                <Image
                  src="/images/images.jpg"
                  fill
                  sizes="(max-width: 768px) 40px, 56px"
                  className="object-contain p-1"
                  alt="Intermediate (TEVTA) Logo"
                />
              </div>
            </div>

            {/* Details Content Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100/80 shadow-sm hover:shadow-md hover:border-slate-200/80 transition-all duration-300 max-w-3xl">
              
              {/* Year Tag */}
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 mb-3 tracking-wide">
                2019 - 2022
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                Intermediate (TEVTA)
              </h3>
              
              <p className="text-slate-500 mt-1 font-semibold text-sm sm:text-base">
                TEVTA Board
              </p>

              <p className="text-slate-400 mt-3 text-xs sm:text-sm leading-relaxed border-t border-slate-50 pt-3">
                Laid the foundation for computing technologies, exploring basic programming structures, local database setups, and graphical illustration layouts.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}