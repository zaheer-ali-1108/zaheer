"use client";

import { Mail, MapPin, MessageSquare, Phone, User } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-20 md:py-28 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

        {/* Section Heading */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Contact
          </h2>
          <div className="w-16 h-1 bg-indigo-600 mt-3 rounded-full"></div>
          <p className="text-slate-500 mt-4 text-sm sm:text-base max-w-lg">
            Have a project, job opportunity, or inquiry? Feel free to reach out directly or send a message below.
          </p>
        </div>

        {/* Grid Container - Form on TOP (order-1), Details below (order-2) on Mobile; Side-by-Side on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* Interactive Form (Top on Mobile: order-1, Right on Desktop: md:order-2) */}
          <div className="order-1 md:order-2 w-full bg-white p-6 sm:p-10 rounded-3xl shadow-lg border border-slate-200/70 flex flex-col justify-between">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Your Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  className="w-full p-4 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none rounded-2xl bg-slate-50/50 text-sm transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full p-4 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none rounded-2xl bg-slate-50/50 text-sm transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  placeholder="+92 310 9684365"
                  className="w-full p-4 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none rounded-2xl bg-slate-50/50 text-sm transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Hi Zaheer, I have a project inquiry..."
                  className="w-full p-4 border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none rounded-2xl bg-slate-50/50 text-sm transition-all text-slate-800"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 active:scale-95 shadow-md duration-300 cursor-pointer font-bold tracking-wide text-xs sm:text-sm uppercase flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details & Name/Number Card (Below on Mobile: order-2, Left on Desktop: md:order-1) */}
          <div className="order-2 md:order-1 bg-white p-6 sm:p-10 rounded-3xl shadow-lg border border-slate-200/70 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight">
                Let's connect & work together.
              </h3>
              <p className="text-slate-500 mt-3 leading-relaxed text-sm sm:text-base">
                Feel free to reach out via WhatsApp, email, or social media. I'm always open to discussing new projects.
              </p>
            </div>

            {/* Direct Contact Details */}
            <div className="space-y-6">
              {/* Name */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Full Name</p>
                  <p className="text-slate-800 font-bold text-base sm:text-lg">Zaheer Ali</p>
                </div>
              </div>

              {/* WhatsApp & Phone Number */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <FaWhatsapp size={22} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">WhatsApp / Phone</p>
                  <a
                    href="https://wa.me/923109684365"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-800 font-bold hover:text-emerald-600 transition-colors text-base sm:text-lg"
                  >
                    +92 310 9684365
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                  <a
                    href="mailto:za4800424@gmail.com"
                    className="text-slate-700 font-semibold hover:text-indigo-600 transition-colors text-sm sm:text-base"
                  >
                    za4800424@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Location</p>
                  <p className="text-slate-700 font-semibold text-sm sm:text-base">Jhelum, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-slate-200/60">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4">Connect With Me</p>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/zaheer-ali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/65 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                  title="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href="https://github.com/zaheerali684"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/65 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                  title="GitHub"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href="https://wa.me/923109684365"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/65 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                  title="WhatsApp"
                >
                  <FaWhatsapp size={18} />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}