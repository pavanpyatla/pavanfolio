import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Download, Terminal, ArrowDown } from 'lucide-react';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { personalInfo } from '../../data/portfolio';

const Hero: React.FC = () => {
  const typedText = useTypingEffect(80, 40, 2500);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gray-950"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/15 rounded-full blur-3xl"
        />
      </div>

      {/* Floating code elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {['const dev = "Pavan"', '<Hero />', 'npm run build', 'git push origin main', 'function solve()', '// MERN Stack'].map((text, i) => (
          <motion.div
            key={i}
            className="absolute text-xs font-mono text-primary-400/15 whitespace-nowrap"
            style={{ top: `${10 + (i * 15) % 80}%`, left: `${5 + (i * 17) % 85}%` }}
            animate={{ y: [0, -10, 0], opacity: [0.1, 0.25, 0.1] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7 }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      {/* Main content — split layout */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-16 py-28">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left — Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' as const }}
            className="flex-1 text-center lg:text-left"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Opportunities</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4"
            >
              <span className="text-white">Hi, I'm </span>
              <span className="bg-gradient-to-r from-primary-400 via-accent-purple to-accent-pink bg-clip-text text-transparent">
                {personalInfo.name.split(' ')[0]}
              </span>
              <motion.span
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
                style={{ originX: 0.7, originY: 0.7, display: 'inline-block' }}
                className="text-4xl sm:text-5xl ml-3"
              >
                👋
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-primary-400 to-accent-purple bg-clip-text text-transparent mb-4"
            >
              Full Stack Developer | MERN | AI Enthusiast
            </motion.p>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Terminal size={16} className="text-primary-400 flex-shrink-0" />
                <span className="text-base sm:text-lg font-mono text-primary-300">
                  {typedText}
                  <span className="typing-cursor" />
                </span>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              I build <span className="text-white font-medium">production-ready</span> scalable web applications with the MERN stack and Spring Boot. Passionate about <span className="text-white font-medium">AI integration</span> and solving complex algorithms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6"
            >
              <motion.a
                href="/resume.pdf"
                download="Pavan_Pyatla_Resume.pdf"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all btn-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={18} />
                Download Resume
              </motion.a>
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all backdrop-blur-sm btn-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
                GitHub
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0a66c2]/20 border border-[#0a66c2]/40 text-[#70b5f9] font-semibold hover:bg-[#0a66c2]/30 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={18} />
                LinkedIn
              </motion.a>
            </motion.div>

            {/* Tech chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2"
            >
              {['React', 'Java', 'Spring Boot', 'Node.js', 'MongoDB', 'AWS'].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.0 + i * 0.08, type: 'spring' }}
                  className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300 backdrop-blur-sm"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Currently building */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-2 justify-center lg:justify-start text-sm text-gray-500 mt-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono">Currently building</span>
              <span className="text-primary-400 font-semibold">Smart Campus Platform</span>
            </motion.div>
          </motion.div>

          {/* Right — Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' as const, delay: 0.3 }}
            className="relative flex-shrink-0"
          >
            {/* Glow behind image */}
            <div className="absolute -inset-10 bg-gradient-to-br from-primary-500/20 via-accent-purple/20 to-accent-pink/15 rounded-[2rem] blur-3xl" />
            
            {/* Image container with floating animation */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative"
              >
              <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden ring-4 ring-primary-500/30 shadow-2xl shadow-primary-500/20">
                <img
                  src="/pavan-hero.jpg"
                  alt="Pavan Pyatla"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative floating elements */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center shadow-lg"
              >
                <span className="text-2xl">⚛️</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 w-14 h-14 rounded-xl bg-gradient-to-br from-accent-pink to-orange-500 flex items-center justify-center shadow-lg"
              >
                <span className="text-xl">🚀</span>
              </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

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
