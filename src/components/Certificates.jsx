import { motion } from "framer-motion";
import certificates from "../data/certificates";

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-cyan-400 uppercase tracking-[8px] text-sm mb-4"
      >
        Achievements
      </motion.p>

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-5xl font-bold mb-16"
      >
        Certificates
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((certificate) => (
          <motion.div
            key={certificate.id}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 hover:border-cyan-400 flex flex-col h-full"
          >
            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-6 flex flex-col flex-1">

              <h3 className="text-2xl font-bold">
                {certificate.title}
              </h3>

              <p className="text-gray-400 mt-2">
                {certificate.issuer}
              </p>

              <a
                href={certificate.pdf}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-block bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl text-center transition"
              >
                View Certificate
              </a>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;