import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Download, ExternalLink, Terminal } from 'lucide-react';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { personalInfo } from '../../data/portfolio';

const Hero: React.FC = () => {
  const typedText = useTypingEffect(80, 40, 2500);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-30" />
        {/* Glowing orbs */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-purple/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-pink/5 rounded-full blur-3xl"
        />
      </div>

      {/* Floating code elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {['const dev = "Pavan"', '<Hero />', 'npm run build', 'git push origin main', 'function solve()', '// MERN Stack', 'React.useState()', 'async/await'].map((text, i) => (
          <motion.div
            key={i}
            className="absolute text-xs font-mono text-primary-400/20 dark:text-primary-400/10 whitespace-nowrap"
            style={{
              top: `${10 + (i * 12) % 80}%`,
              left: `${5 + (i * 17) % 85}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.7,
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      <div className="relative container-max section-padding pt-28 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Status badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Opportunities</span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
              <span className="text-white">Hi, I'm </span>
              <span className="bg-gradient-to-r from-primary-400 via-accent-purple to-accent-pink bg-clip-text text-transparent">
                {personalInfo.name.split(' ')[0]}
              </span>
              <br />
              <span className="text-white">{personalInfo.name.split(' ')[1]}</span>
            </h1>
          </motion.div>

          {/* Typing effect */}
          <motion.div variants={itemVariants} className="h-12 flex items-center">
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Terminal size={16} className="text-primary-400 flex-shrink-0" />
              <span className="text-lg sm:text-xl font-mono text-primary-300">
                {typedText}
                <span className="typing-cursor" />
              </span>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-gray-400 text-base sm:text-lg leading-relaxed"
          >
            CS Engineering student at LPU building{' '}
            <span className="text-white font-medium">production-ready</span> MERN applications and
            solving <span className="text-white font-medium">complex algorithms</span>. Turning ideas
            into impactful digital experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={16} />
              GitHub
            </motion.a>
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a66c2]/20 border border-[#0a66c2]/40 text-[#70b5f9] font-semibold text-sm transition-all duration-300 hover:scale-105 hover:bg-[#0a66c2]/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink size={16} />
              LinkedIn
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download="Pavan_Pyatla_Resume.pdf"
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={16} />
              <span className="text-gray-700 dark:text-gray-200">Resume</span>
            </motion.a>
          </motion.div>

          {/* Social icons */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 text-gray-500 hover:text-primary-400 transition-colors text-sm"
            >
              <Mail size={14} />
              <span className="font-mono">{personalInfo.email}</span>
            </a>
          </motion.div>

          {/* Tech stack chips */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mt-2">
            {['React', 'Node.js', 'MongoDB', 'TypeScript', 'C++', 'DSA'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-gray-400"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-gray-600 hover:text-primary-400 transition-colors"
          >
            <span className="text-xs font-mono text-gray-600">scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
