import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "Bachelor of Engineering",
    specialization: "Computer Science & Business Systems",
    college: "St. Joseph Engineering College, Mangaluru",
    duration: "2022 – 2026",
    score: "CGPA: 8.7",
  },
  {
    degree: "Pre-University Course (PCMB)",
    specialization: "",
    college: "Government PU Women's College, Balmatta",
    duration: "2020 – 2022",
    score: "89.83%",
  },
];

const Education = () => {
  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-24">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4"
      >
        Education
      </motion.p>

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-5xl font-bold mb-16"
      >
        Academic Journey
      </motion.h2>

      <div className="space-y-8">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <div className="flex items-start gap-5">
              <FaGraduationCap className="text-cyan-400 text-3xl mt-1" />

              <div>
                <h3 className="text-2xl font-bold">{edu.degree}</h3>

                {edu.specialization && (
                  <p className="text-cyan-300 mt-2">
                    {edu.specialization}
                  </p>
                )}

                <p className="text-gray-400 mt-2">
                  {edu.college}
                </p>

                <p className="text-gray-500 mt-2">
                  {edu.duration}
                </p>

                <p className="text-white font-semibold mt-3">
                  {edu.score}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;