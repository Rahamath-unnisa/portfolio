import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="font-sans text-gray-800 bg-gradient-to-b from-white to-gray-100">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 sticky top-0 bg-white/80 backdrop-blur shadow-sm z-50">
        <h1 className="text-xl font-bold">Rahamath</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-4"
        >
          Hi, I'm Rahamath Unnisa
        </motion.h1>
        <p className="text-lg mb-3 text-gray-600">Frontend Developer | React.js</p>
        <p className="mb-6 max-w-xl mx-auto text-gray-500">
          I build responsive, user-friendly web applications with modern technologies and clean UI.
        </p>
        <div className="space-x-4">
          <a href="#projects" className="bg-black text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition">
            View Projects
          </a>
          <a href="/resume.pdf" className="border px-6 py-3 rounded-xl hover:bg-gray-200 transition">
            Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          I am a frontend developer with hands-on experience building real-world applications using React, APIs, and full-stack technologies. I enjoy solving problems, improving UI/UX, and continuously learning new tools.
        </p>
      </section>

      {/* Projects */}
      {/* Projects */}
      <section id="projects" className="p-12">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">

          {/* Project 1 */}
          <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg">
            <h3 className="font-bold text-xl mb-2">Task Tracker</h3>
            <p className="text-gray-600 mb-4">Full-stack task management app with CRUD operations</p>
            <div className="space-x-4">
              <a href="https://github.com/Rahamath-unnisa/task-tracker" target="_blank" className="text-blue-600 font-medium">GitHub</a>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg">
            <h3 className="font-bold text-xl mb-2">Bitcoin Price Tracker</h3>
            <p className="text-gray-600 mb-4">Real-time crypto tracker with charts and API</p>
            <div className="space-x-4">
              <a href="https://github.com/Rahamath-unnisa/bitcoin-price-tracker" target="_blank" className="text-blue-600 font-medium">GitHub</a>
            </div>
          </motion.div>

          {/* Project 3 */}
          <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg">
            <h3 className="font-bold text-xl mb-2">Unit Converter</h3>
            <p className="text-gray-600 mb-4">Responsive app for unit conversions</p>
            <div className="space-x-4">
              <a href="https://github.com/Rahamath-unnisa/UniteConvertor" target="_blank" className="text-blue-600 font-medium">GitHub</a>
            </div>
          </motion.div>

        </div>
      </section>


      {/* Skills */}
      <section id="skills" className="p-12 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "FastAPI",
            "PostgreSQL",
            "Git",
          ].map((skill, i) => (
            <span key={i} className="px-4 py-2 bg-gray-200 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-600">rahamathunnisa287@gmail.com</p>
        <p className="text-gray-600 mb-4">+91 7026079699</p>
        <div className="space-x-4">
          <a href="https://www.linkedin.com/in/rahamath-unnisa-1626563a3/" className="underline">LinkedIn</a>
          <a href="https://github.com/Rahamath-unnisa" className="underline">GitHub</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 text-gray-500">
        © 2026 Rahamath Unnisa
      </footer>
    </div>
  );
}
