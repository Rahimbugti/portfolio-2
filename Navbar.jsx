import { useState } from "react";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      <h1 className="text-xl font-bold">Rahim</h1>

      <div className="space-x-6">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <button onClick={() => setShowMenu(!showMenu)}>Menu</button>

      {showMenu && (
        <div className="absolute top-16 right-5 bg-black p-4">
          <a href="#contact">Contact</a>
        </div>
      )}
    </nav>
  );
}