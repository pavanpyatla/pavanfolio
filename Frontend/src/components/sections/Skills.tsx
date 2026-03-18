import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories, techIcons } from '../../data/portfolio';

const techIconMap: Record<string, string> = {
  'Java': '☕',
  'JavaScript': '🟡',
  'SQL': '🗄️',
  'Python': '🐍',
  'Flask': '🌶️',
  'React': '⚛️',
  'Node.js': '🟢',
  'Bootstrap': '🅱️',
  'MongoDB': '🍃',
  'MySQL': '🐬',
  'PostgreSQL': '🐘',
  'AWS': '☁️',
  'Linux': '🐧',
  'Windows': '🪟',
  'Git': '📦',
  'GitHub': '🐱',
  'Visual Studio': '💙',
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative overflow-hidden bg-gray-950 py-20 px-6 md:px-16">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            What I work with
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Tech <span className="bg-gradient-to-r from-primary-400 to-accent-purple bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A curated set of technologies I use to build high-quality, scalable applications.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-lg shadow-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="font-bold text-white text-sm">
                  {category.category}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: catIndex * 0.1 + skillIndex * 0.05,
                      type: 'spring',
                      stiffness: 200,
                    }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 cursor-default transition-all hover:border-primary-500/30 hover:text-primary-300"
                  >
                    <span>{techIconMap[skill] || '•'}</span>
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </div>

              {/* Subtle glow on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
              />
            </motion.div>
          ))}
        </div>

        {/* Tech icons row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-center text-xs font-mono text-gray-600 tracking-widest uppercase mb-6">
            Technologies & Tools
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(techIcons).map(([name, url], i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4, scale: 1.1 }}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-primary-500/30 transition-all duration-200 cursor-default"
                title={name}
              >
                <img
                  src={url}
                  alt={name}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span className="text-xs text-gray-500 font-mono">{name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
