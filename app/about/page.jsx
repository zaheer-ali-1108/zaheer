"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="py-16"
    >
      <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl duration-300">

        <h1 className="text-5xl font-bold mb-8">

          About

          <span className="text-blue-600">
            {" "}Me
          </span>

        </h1>

        <div className="space-y-6 text-lg text-slate-600 leading-9">

          <p>

            I’m Zaheer Ali, a passionate Full Stack Developer and Graphic Designer who loves turning ideas into powerful digital experiences.

          </p>

          <p>

            I specialize in building fast, scalable and modern web applications using Next.js, React.js, Node.js and MongoDB.

          </p>

          <p>

            Alongside development, I have a strong creative side and design professional graphics using Canva, Adobe Illustrator and Photoshop.

          </p>

          <p>

            My goal is to combine technology and creativity to build beautiful and impactful products.

          </p>

        </div>

      </div>

    </motion.section>
  );
}