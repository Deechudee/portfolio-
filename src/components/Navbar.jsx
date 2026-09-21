
import { useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="relative flex justify-between items-center px-6 md:px-10 py-6">
      {/* Logo */}
      <h1 className="text-xl md:text-2xl font-bold text-cyan-400">
        Deekshitha.dev
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 lg:gap-8 items-center">
        <a href="#about" className="hover:text-cyan-400">About</a>
        <a href="#skills" className="hover:text-cyan-400">Skills</a>
        <a href="#experience" className="hover:text-cyan-400">Experience</a>
        <a href="#projects" className="hover:text-cyan-400">Projects</a>
        <a href="#certificates" className="hover:text-cyan-400">Certificates</a>
        <a href="#contact" className="hover:text-cyan-400">Contact</a>

        <a
          href="https://github.com/Deechudee"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={22} />
        </a>

        <a
          href="https://www.linkedin.com/in/deekshitha-poojary-954332271/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin size={22} />
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 flex flex-col items-center gap-5 py-6 md:hidden z-50">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#certificates" onClick={closeMenu}>Certificates</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <div className="flex gap-6">
            <a
              href="https://github.com/Deechudee"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/deekshitha-poojary-954332271/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

