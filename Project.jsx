import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      title: "E-commerce App",
      desc: "Online shopping website using React",
      img: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a",
      details: "This project is built using React, Tailwind and includes cart system, product listing and checkout flow.",
    },
    {
      title: "Netflix Clone",
      desc: "Movie streaming UI like Netflix",
      img: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
      details: "Netflix UI clone with movie cards, hover effects and category sections.",
    },
    {
      title: "Food Delivery App",
      desc: "Food ordering web app",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      details: "Food ordering UI with menu, cart and order system design.",
    },
  ];

  return (
    <section className="relative py-24 bg-black px-6">

      <h2 className="text-3xl text-center text-red-500 mb-12 font-bold">
        Projects
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {projects.map((p) => (
          <div
            key={p.title}
            onClick={() => setSelected(p)}
            className="cursor-pointer bg-[#141414] rounded-xl overflow-hidden 
            border border-gray-800 
            hover:border-red-600 
            hover:shadow-lg hover:shadow-red-600/30 
            hover:-translate-y-3 transition"
          >

            <img src={p.img} className="h-48 w-full object-cover" />

            <div className="p-5">
              <h3 className="text-xl font-bold text-white">{p.title}</h3>
              <p className="text-gray-400 mt-2">{p.desc}</p>
            </div>

          </div>
        ))}

      </div>

      {/* 🔥 MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          <div className="bg-[#141414] p-6 rounded-xl max-w-md w-full relative">

            {/* Close button */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-3 text-white text-xl"
            >
              ✖
            </button>

            <img src={selected.img} className="rounded-lg mb-4" />

            <h2 className="text-2xl text-red-500 font-bold">
              {selected.title}
            </h2>

            <p className="text-gray-300 mt-3">
              {selected.details}
            </p>

            <button className="mt-5 px-5 py-2 bg-red-600 hover:bg-red-700 rounded-full">
              Live Demo
            </button>

          </div>

        </div>
      )}

    </section>
  );
}