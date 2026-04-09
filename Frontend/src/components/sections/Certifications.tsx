import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../../data/portfolio';
import { Award, ExternalLink } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-10" />

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            Credentials
          </span>
          <h2 className="section-heading">
            Certifications & <span className="gradient-text">Training</span>
          </h2>
          <p className="section-subtitle">
            Continuous learning through industry-recognized certifications and intensive bootcamps.
          </p>
        </motion.div>

        {/* Certification cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-2xl card-hover group relative overflow-hidden flex flex-col justify-between h-full"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
              />

              <div>
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-xl flex-shrink-0 shadow-lg`}
                  >
                    {cert.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-snug mb-1">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-primary-500 dark:text-primary-400 font-medium">
                        {cert.issuer}
                      </p>
                      <span className="text-gray-300 dark:text-gray-700">•</span>
                      <span className="text-xs text-gray-400 font-mono">{cert.year}</span>
                    </div>
                  </div>
                </div>

                {/* Award icon */}
                <div className="mt-4 flex items-center gap-2">
                  <Award size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-400 dark:text-gray-600">Certificate of Completion</span>
                </div>
              </div>

              {cert.fileUrl && (
                <motion.a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-xs font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-200 dark:hover:border-primary-800 transition-all group/btn"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={12} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </motion.a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Training section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 lg:p-8 rounded-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <span className="text-lg">☕</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">Java Bootcamp</h3>
              <p className="text-sm text-gray-500">Lovely Professional University</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
            An intensive bootcamp focused on mastering Data Structures and Algorithms from the ground up, building strong problem-solving fundamentals.
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              'Data Structures',
              'Algorithms',
              'Two Pointer Technique',
              'Sliding Window',
              'Recursion',
              'Backtracking',
              'Time Complexity',
            ].map((topic, i) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
              >
                {topic}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
