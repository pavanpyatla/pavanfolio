import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Cpu, Server } from 'lucide-react';
import { personalInfo } from '../../data/portfolio';

const highlights = [
  {
    icon: <Server className="text-primary-400" size={24} />,
    title: 'Full Stack Expertise',
    description:
      'Built and deployed end-to-end applications using the MERN stack and Spring Boot, ensuring scalable backend architectures and dynamic frontends.',
  },
  {
    icon: <Cpu className="text-accent-purple" size={24} />,
    title: 'AI Integration',
    description:
      'Experience integrating Large Language Models (Gemini API) to create intelligent, context-aware platforms that solve real business problems.',
  },
  {
    icon: <CheckCircle2 className="text-emerald-400" size={24} />,
    title: 'Strong DSA Foundation',
    description:
      'Data Structures and Algorithms problems solved on GeeksforGeeks, applying optimized algorithmic approaches to software development.',
  },
  {
    icon: <TrendingUp className="text-accent-pink" size={24} />,
    title: 'NxtWave Trainee',
    description:
      'Currently honing advanced full-stack skills as a Full Stack Trainee at NxtWave CCBP 4.0, focusing on production-grade standards.',
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative overflow-hidden bg-gray-950 py-20 px-6 md:px-16">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-pink/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            Why me?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Experience & <span className="bg-gradient-to-r from-primary-400 to-accent-purple bg-clip-text text-transparent">Highlights</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            What sets me apart and the key strengths I bring to every project.
          </p>
        </motion.div>

        {/* Experience Card */}
        <div className="max-w-4xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-px rounded-2xl bg-gradient-to-br from-primary-500/30 via-accent-purple/30 to-accent-pink/30"
          >
            <div className="bg-gray-950 rounded-2xl p-8 sm:p-10 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {personalInfo.experience.role}
                  </h3>
                  <p className="text-lg text-primary-400 font-medium">
                    {personalInfo.experience.company}
                  </p>
                </div>
                <div className="shrink-0 text-center px-5 py-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="block text-xs text-gray-500 font-mono mb-0.5">Duration</span>
                  <span className="font-bold text-white text-sm">{personalInfo.experience.period}</span>
                </div>
              </div>
              <ul className="space-y-3">
                {personalInfo.experience.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-7 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
