import { motion } from "framer-motion";

const stats = [
  {
    number: "8.7",
    label: "CGPA",
  },
  
  {
    number: "Top 30",
    label: "DevHost Hackathon",
  },
  {
    number: "2",
    label: "Internships",
  },
];

const Stats = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center max-w-5xl mx-auto">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="w-80 bg-slate-900 border border-slate-700 rounded-xl p-8 text-center shadow-lg hover:border-cyan-400 transition"
          >
            <h1 className="text-5xl font-bold text-cyan-400">
              {item.number}
            </h1>

            <p className="mt-3 text-gray-300">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
