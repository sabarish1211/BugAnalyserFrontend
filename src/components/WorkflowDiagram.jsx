import { motion } from "framer-motion";

const steps = [
  { title: "Report", desc: "Submit bugs quickly and easily." },
  { title: "Assign", desc: "Assign bugs to team members efficiently." },
  { title: "Track", desc: "Monitor progress in real-time." },
  { title: "Resolve", desc: "Resolve bugs faster with insights." },
];

export default function WorkflowDiagram() {
  return (
    <section className="py-24 px-8 sm:px-16 lg:px-24 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          How BugAnalyser Works
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
          Follow a simple workflow to report, assign, track, and resolve bugs efficiently.
        </p>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.3 }}
            className="flex flex-col items-center text-center md:w-1/4 mb-12 md:mb-0 relative"
          >
            {/* Circle Number */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-2xl shadow-lg mb-4">
              {i + 1}
            </div>

            {/* Step Title */}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>

            {/* Step Description */}
            <p className="text-gray-600 dark:text-gray-300">{step.desc}</p>

            {/* Arrow between steps */}
            {i < steps.length - 1 && (
              <motion.div
                className="hidden md:block absolute top-10 right-[-50%] w-40 h-1 bg-gradient-to-r from-blue-500 to-indigo-600"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: i * 0.3 + 0.3 }}
                style={{ transformOrigin: "left" }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Mobile Version - Vertical Arrows */}
      <div className="md:hidden mt-12 space-y-12">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-lg mb-4">
              {i + 1}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{step.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
