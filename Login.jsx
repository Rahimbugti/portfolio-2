import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white/10 backdrop-blur-md border-b border-white/10 sticky top-0">
        <h1 className="text-2xl font-bold text-cyan-400">Rahim Bakhsh</h1>
        <div className="space-x-6 font-medium">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <img
            src="https://via.placeholder.com/150"
            alt="profile"
            className="mx-auto rounded-full border-4 border-cyan-400 shadow-lg mb-6"
          />

          <h2 className="text-5xl font-bold">
            Hi, I'm <span className="text-cyan-400">Rahim Bakhsh</span>
          </h2>

          <p className="text-xl mt-4 text-gray-300">
            Frontend Developer | React | Next.js | UI Lover
          </p>

          <button className="mt-8 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-full font-semibold transition">
            Hire Me
          </button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6 text-cyan-400">About Me</h2>
        <p className="text-center text-gray-300 leading-relaxed">
          I am a passionate frontend developer specialized in React and Next.js.
          I build modern, responsive and high-performance web applications with clean UI and great UX.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-white/5">
        <h2 className="text-3xl font-bold text-center mb-10 text-cyan-400">Skills</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6">
          {["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind"].map((skill) => (
            <div
              key={skill}
              className="p-6 text-center bg-white/10 rounded-xl border border-white/10 hover:border-cyan-400 hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-cyan-400">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white/10 rounded-xl border border-white/10 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-cyan-400">E-commerce App</h3>
            <p className="text-gray-300 mt-2">
              Full React e-commerce website with cart and checkout system.
            </p>
          </div>

          <div className="p-6 bg-white/10 rounded-xl border border-white/10 hover:scale-105 transition">
            <h3 className="text-xl font-bold text-cyan-400">Portfolio Website</h3>
            <p className="text-gray-300 mt-2">
              Modern responsive portfolio built with React and Tailwind.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 text-center bg-white/5">
        <h2 className="text-3xl font-bold mb-4 text-cyan-400">Contact Me</h2>
        <p className="text-gray-300">Email: your@email.com</p>

        <button className="mt-6 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-full transition">
          Send Message
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center p-5 text-gray-400 bg-black/10 mt-10">
        © 202 Rahim Bakhsh | Built with React
      </footer>

    </div>
  );
}
