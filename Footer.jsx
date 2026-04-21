export default function Footer() {
  return (
    <footer className="relative bg-black text-gray-400 pt-20 pb-10 px-6">

      {/* 🔥 TOP CURVE */}
      <div className="absolute top-0 left-0 w-full rotate-180 leading-none">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#141414"
            d="M0,224L80,213.3C160,203,320,181,480,165.3C640,149,800,139,960,160C1120,181,1280,235,1360,261.3L1440,288V320H0Z"
          ></path>
        </svg>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto text-center">

        {/* Image */}
        <img
          src="/myphoto.jpg"
          alt="Rahim"
          className="w-24 h-24 mx-auto rounded-full border-2 border-red-600 mb-4 hover:scale-110 transition"
        />

        <h2 className="text-xl font-bold text-white">
          Rahim Bakhsh
        </h2>

        <p className="text-gray-500 mt-2">
          Frontend Developer | React | Next.js
        </p>

        {/* Links */}
        <div className="flex justify-center gap-6 mt-6 text-sm">
          <a href="#about" className="hover:text-red-500">About</a>
          <a href="#skills" className="hover:text-red-500">Skills</a>
          <a href="#projects" className="hover:text-red-500">Projects</a>
          <a href="#contact" className="hover:text-red-500">Contact</a>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-gray-600 text-sm">
          © 2026 Rahim Bakhsh. All rights reserved.
        </p>

      </div>
    </footer>
  );
}