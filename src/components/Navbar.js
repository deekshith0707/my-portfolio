import React, { useState } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full top-0 left-0 bg-gray-800 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-400">Deekshith P Kumar</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-200 font-medium">
          <li><a href="#about" className="hover:text-blue-300 transition">About</a></li>
          <li><a href="#projects" className="hover:text-blue-300 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-300 transition">Contact</a></li>
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex gap-4 text-gray-200">
          <a href="https://github.com/deekshith0707" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/deekshith-p-kumar-611236259/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
            <FaLinkedin size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden cursor-pointer text-gray-200" onClick={toggleMenu}>
          {isOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="flex flex-col items-center bg-gray-800 w-full py-6 md:hidden shadow-lg">
          <li className="py-2"><a href="#about" onClick={toggleMenu} className="hover:text-blue-300 transition">About</a></li>
          <li className="py-2"><a href="#projects" onClick={toggleMenu} className="hover:text-blue-300 transition">Projects</a></li>
          <li className="py-2"><a href="#contact" onClick={toggleMenu} className="hover:text-blue-300 transition">Contact</a></li>
          <div className="flex gap-4 mt-4 text-gray-200">
            <a href="https://github.com/deekshith0707" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/deekshith-p-kumar-611236259/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
              <FaLinkedin size={20} />
            </a>
          </div>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
