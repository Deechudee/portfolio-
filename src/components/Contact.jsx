import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4"
      >
        Contact
      </motion.p>

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-5xl font-bold mb-12"
      >
        Let's Connect
      </motion.h2>

      <div className="bg-slate-900 rounded-3xl p-10 border border-slate-700">

        <div className="space-y-8">

          <div className="flex items-center gap-5">
            <FaEnvelope className="text-cyan-400 text-2xl" />
            <a
              href="mailto:YOUR_EMAIL@gmail.com"
              className="hover:text-cyan-400"
            >
              deekshithadeechu14@gmail.com
            </a>
          </div>

          

          <div className="flex items-center gap-5">
            <FaLinkedin className="text-cyan-400 text-2xl" />
            <a
              href="https://www.linkedin.com/in/deekshitha-poojary-954332271/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400"
            >
              LinkedIn Profile
            </a>
          </div>

          <div className="flex items-center gap-5">
            <FaGithub className="text-cyan-400 text-2xl" />
            <a
              href="https://github.com/Deechudee"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400"
            >
              github.com/Deechudee
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;