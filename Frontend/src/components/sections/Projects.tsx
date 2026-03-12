import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/portfolio';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-10" />

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            What I've built
          </span>
          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-ready applications built with modern technologies and clean architecture.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass-card rounded-3xl p-0 overflow-hidden group card-hover"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Visual panel */}
                <div
                  className={`relative lg:w-2/5 min-h-[200px] bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}
                >
                  {/* Grid pattern overlay */}
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  {/* Background glow */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-white/10 blur-2xl" />
                  </div>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 text-8xl select-none drop-shadow-2xl"
                  >
                    {project.icon}
                  </motion.div>
                  {/* Project number */}
                  <div className="absolute top-4 left-4 text-white/30 font-black text-6xl font-mono leading-none">
                    0{i + 1}
                  </div>
                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2 py-1 rounded-lg bg-white/20 text-white text-xs font-medium backdrop-blur-sm border border-white/30">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Content panel */}
                <div className="flex-1 p-6 lg:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                          {project.description}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="text-gray-400 group-hover:text-primary-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 flex-shrink-0 mt-1"
                      />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.longDescription}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div>
                    <p className="text-xs text-gray-400 dark:text-gray-600 uppercase tracking-wider font-mono mb-3">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="skill-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-xs py-2 px-4"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={14} />
                        View Code
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs py-2 px-4"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </motion.a>
                    )}
                    {!project.liveUrl && (
                      <span className="text-xs text-gray-400 dark:text-gray-600 font-mono">
                        // In Development
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
            Want to see more of my work?
          </p>
          <motion.a
            href="https://github.com/pavanpyatla"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={16} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
