import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt } from "react-icons/fa";
import profile from "../assets/images/Profile.jpeg";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4">
          About Me
        </p>

        <h2 className="text-5xl font-bold mb-8">
          Curious developer.<br />
          Passionate builder.
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div>
            <p className="text-gray-400 leading-8 text-lg">
              I'm <span className="text-white font-semibold">Deekshitha
              Poojary</span>, a Full Stack Developer with internship
              experience building MERN stack applications.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              I enjoy creating responsive web applications,
              designing REST APIs and learning modern technologies
              that solve real-world problems.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-slate-900 p-5 rounded-xl">
                <FaReact className="text-cyan-400 text-3xl mb-3" />
                React
              </div>

              <div className="bg-slate-900 p-5 rounded-xl">
                <FaNodeJs className="text-green-400 text-3xl mb-3" />
                Node.js
              </div>

              <div className="bg-slate-900 p-5 rounded-xl">
                <FaDatabase className="text-yellow-400 text-3xl mb-3" />
                MongoDB
              </div>

              <div className="bg-slate-900 p-5 rounded-xl">
                <FaGitAlt className="text-orange-400 text-3xl mb-3" />
                Git
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

            <div className="flex justify-center">
              <img
                src={profile}
                alt="Deekshitha Poojary"
                className="w-80 h-96 object-cover rounded-3xl border-2 border-cyan-400 shadow-lg shadow-cyan-500/20"
              />
            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
};

export default About;