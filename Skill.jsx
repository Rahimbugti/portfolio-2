export default function Home() {
  const skills = ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind"];

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans">

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">

        {/* subtle background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.15),transparent_50%)]"></div>

        {/* PROFILE */}
        <div className="relative z-10">
          <img
            src="/hh.jpeg"
            className="w-36 h-36 md:w-44 md:h-44 rounded-full border border-white/10 shadow-2xl 
            hover:scale-105 transition duration-500"
          />

          <h1 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            Hi, I'm <span className="text-red-500">Rahim Bakhsh</span>
          </h1>

          <p className="text-gray-400 mt-4 text-base md:text-lg">
            Frontend Developer • React • Next.js • UI Enthusiast
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex gap-4 justify-center flex-wrap">

            <button className="px-7 py-3 bg-red-600 hover:bg-red-700 
            rounded-full text-sm font-medium transition duration-300
            shadow-lg hover:shadow-red-500/40 hover:scale-105">
              View Projects
            </button>

            <a
              href="https://www.instagram.com/rohimbaloch/"
              target="_blank"
              className="px-7 py-3 rounded-full border border-white/20
              text-sm hover:bg-white hover:text-black transition duration-300"
            >
              Contact Me
            </a>

          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 px-6 bg-[#0b0b0b]">

        <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {skills.map((skill) => (
            <div
              key={skill}
              className="group p-5 rounded-xl bg-white/5 border border-white/10
              text-center hover:border-red-500 transition duration-300"
            >
              <p className="text-gray-300 group-hover:text-white transition">
                {skill}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}