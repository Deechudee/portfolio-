import { motion } from "framer-motion";
import resume from "../assets/resume/Deekshitha_Poojary (2).pdf";

const Hero = () => {
  return (
    <section className="flex flex-col justify-center items-center text-center h-[85vh] px-6">
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-cyan-400 text-xl"
      >
        Hello, I'm
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-6xl font-extrabold mt-4"
      >
        Deekshitha Poojary
      </motion.h1>

      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-2xl text-gray-300 mt-6"
      >
        Full Stack Developer | MERN Stack
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="max-w-2xl mt-8 text-gray-400"
      >
        Passionate about building responsive web applications using React,
        Node.js, Express.js, and MongoDB. I love creating scalable and
        user-friendly solutions.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="flex gap-6 mt-10"
      >
        <a
          href="#projects"
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
        >
          View Projects
        </a>

        <a
          href={resume}
          download="Deekshitha_Poojary_Resume.pdf"
          className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition"
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;