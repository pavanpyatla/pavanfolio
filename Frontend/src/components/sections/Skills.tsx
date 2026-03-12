import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolio';

const techIconMap: Record<string, string> = {
  'C++': '🔵',
  'Python': '🐍',
  'Java': '☕',
  'JavaScript': '🟡',
  'React.js': '⚛️',
  'Tailwind CSS': '🎨',
  'TypeScript': '📘',
  'HTML/CSS': '🌐',
  'Responsive Design': '📱',
  'Node.js': '🟢',
  'Express.js': '⚡',
  'MongoDB': '🍃',
  'REST APIs': '🔌',
  'JWT Auth': '🔐',
  'Git': '📦',
  'GitHub': '🐱',
  'VS Code': '💙',
  'Vercel': '▲',
  'Cloudinary': '☁️',
  'Data Structures': '🧮',
  'Algorithms': '📊',
  'OOP': '🏗️',
  'Problem Solving': '🧩',
  'System Design': '🏛️',
};

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="section-padding bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-10" />

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            What I work with
          </span>
          <h2 className="section-heading">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="section-subtitle">
            A curated set of technologies I use to build high-quality, scalable applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              className="glass-card p-6 rounded-2xl card-hover group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-lg shadow-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">
                  {category.category}
                </h3>
              </div>

              {/* Skills grid */}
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
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300 cursor-default transition-all hover:border-primary-300 dark:hover:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-700 dark:hover:text-primary-300"
                  >
                    <span>{techIconMap[skill] || '•'}</span>
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </div>

              {/* Gradient border effect on hover */}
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
          transition={{ delay: 0.5 }}
          className="mt-14"
        >
          <p className="text-center text-xs font-mono text-gray-400 dark:text-gray-600 tracking-widest uppercase mb-6">
            Technologies & Tools
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
              { name: 'Node.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
              { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
              { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
              { name: 'TypeScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
              { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
              { name: 'Java', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
              { name: 'C++', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
              { name: 'Git', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
              { name: 'GitHub', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
            ].map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.1 }}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 cursor-default"
                title={tech.name}
              >
                <img
                  src={tech.url}
                  alt={tech.name}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
