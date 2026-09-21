import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">

        <p className="text-gray-400 text-center">
          © {new Date().getFullYear()} Deekshitha Poojary. Built with React & Tailwind CSS.
        </p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <a
            href="https://github.com/Deechudee"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/deekshitha-poojary-954332271/"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>

      <p className="text-center text-gray-500 pb-6 flex justify-center items-center gap-2">
        Made with <FaHeart className="text-red-500" /> by Deekshitha
      </p>
    </footer>
  );
};

export default Footer;