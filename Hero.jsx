export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526378722484-bd91ca387e72')", // apni image laga sakte ho
        }}
      ></div>

      {/* Dark Overlay (Netflix Style) */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 px-6">
        
        {/* Profile Image */}
        <img
          src="/tt.jpeg" // apni image lagao
          alt="Rahim"
          className="w-40 h-40 mx-auto rounded-full border-4 border-red-600 shadow-lg mb-6 hover:scale-105 transition"
        />

        <h2 className="text-5xl md:text-6xl font-extrabold">
          Hi, I'm <span className="text-red-600">Rahim Bakhsh</span>
        </h2>

        <p className="text-gray-300 mt-4 text-lg">
          Frontend Developer | React | Next.js
        </p>

        {/* Buttons */}
        <div className="mt-6 space-x-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full shadow-lg transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-white rounded-full hover:bg-white hover:text-black transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}