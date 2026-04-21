export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-br from-black via-gray-900 to-black"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="/hh.jpeg" // yahan apni image link lagana
            alt="Rahim"
            className="w-64 h-64 object-cover rounded-2xl border-4 border-red-600 shadow-lg hover:scale-105 transition duration-300"
          />
        </div>

        {/* Text */}
        <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-red-500/20">
          <h2 className="text-4xl font-bold text-red-600 mb-4">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed">
            I am <span className="text-red-500 font-semibold">Rahim Bakhsh</span>, 
            a Computer Science student and passionate frontend developer.  
            I specialize in building modern and responsive web applications 
            using <span className="text-red-500">React</span>,{" "}
            <span className="text-red-500">Next.js</span>, and JavaScript.
          </p>

          <p className="text-gray-400 mt-4">
            I love creating real-world projects like E-commerce platforms, 
            Netflix clones, and user-friendly web apps. My goal is to grow 
            as a professional developer and build high-quality digital products.
          </p>

          {/* Button */}
          <a
            href="#Project"
            className="inline-block mt-6 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full transition shadow-md"
          >
            View My Work
          </a>
        </div>
      </div>
    </section>
  );
}