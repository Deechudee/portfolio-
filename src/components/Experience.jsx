import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

import suprMentrCertificate from "../assets/internship/SuperMentr.pdf";
import salesforceCertificate from "../assets/internship/Salesforce.pdf";

const experiences = [
  {
    company: "SuprMentr Technologies Pvt Ltd",
    role: "Full Stack Web Development Intern",
    duration: "Feb 2026 – May 2026",
    points: [
      "Developed responsive MERN stack web applications using React, Node.js, Express.js and MongoDB.",
      "Built REST APIs and integrated frontend with backend.",
      "Implemented JWT authentication and CRUD operations.",
      "Collaborated using Git and GitHub.",
    ],
    certificate: suprMentrCertificate,
  },
  {
    company: "Agentblazer Champion Program (SmartBridge)",
    role: "Salesforce Developer Intern",
    duration: "May 2025 – July 2025",
    points: [
      "Gained hands-on experience in Apex, Lightning Web Components (LWC), data management, security and process automation.",
      "Worked on real-world Salesforce development tasks under guided mentorship.",
      "Improved problem-solving and application development skills.",
    ],
    certificate: salesforceCertificate,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24">
      <p className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4">
        Experience
      </p>

      <h2 className="text-5xl font-bold mb-16">
        My Professional Journey
      </h2>

      <div className="space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 rounded-2xl border border-slate-700 p-8"
          >
            <h3 className="text-2xl font-bold">{exp.role}</h3>

            <p className="text-cyan-400 mt-2">
              {exp.company}
            </p>

            <p className="text-gray-400 mb-6">
              {exp.duration}
            </p>

            <ul className="space-y-3 text-gray-300">
              {exp.points.map((point, i) => (
                <li key={i}>✔ {point}</li>
              ))}
            </ul>

            <a
              href={exp.certificate}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl"
            >
              <FaExternalLinkAlt />
              View Certificate
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;