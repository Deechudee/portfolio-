import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-6">
      <h1 className="text-2xl font-bold text-cyan-400">
        Deekshitha.dev
      </h1>

      <div className="flex gap-8 items-center">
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
    </nav>
  );
};

export default Navbar;