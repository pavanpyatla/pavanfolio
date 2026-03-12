import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, Rocket } from 'lucide-react';
import { personalInfo, stats } from '../../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-dots opacity-30 dark:opacity-10" />

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            Get to know me
          </span>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            A passionate developer who loves turning complex problems into elegant solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Avatar + info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            {/* Avatar placeholder with gradient initials */}
            <div className="relative">
              <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-primary-500 via-accent-purple to-accent-pink flex items-center justify-center shadow-2xl shadow-primary-500/30">
                <span className="text-5xl font-black text-white">PP</span>
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-[28px] border-2 border-dashed border-primary-200 dark:border-primary-900 animate-spin-slow opacity-60" />
              {/* Status dot */}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-400 border-4 border-white dark:border-gray-950 flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
            </div>

            {/* Info cards */}
            <div className="flex flex-col gap-3 w-full max-w-sm">
              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-primary-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Education</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">B.Tech CSE • LPU</p>
                  <p className="text-xs text-gray-500">{personalInfo.education.period}</p>
                </div>
              </div>

              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-purple/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-accent-purple" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{personalInfo.location}</p>
                </div>
              </div>

              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-pink/10 flex items-center justify-center flex-shrink-0">
                  <Code2 size={18} className="text-accent-pink" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Focus Area</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">MERN Stack + DSA</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio + stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Building Tomorrow's{' '}
                <span className="gradient-text">Web Applications</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Beyond code, I thrive on the challenge of algorithmic problem-solving. With 100+ 
                problems solved on GeeksforGeeks and training in advanced DSA topics, I bring 
                both <span className="text-gray-900 dark:text-white font-medium">engineering discipline</span> and{' '}
                <span className="text-gray-900 dark:text-white font-medium">creative thinking</span> to every project.
              </p>
            </div>

            {/* What I focus on */}
            <div className="flex flex-col gap-2">
              {[
                { icon: Rocket, text: 'Building full-stack MERN applications from scratch', color: 'text-primary-400' },
                { icon: Code2, text: 'Solving complex DSA problems & optimizing algorithms', color: 'text-accent-purple' },
                { icon: GraduationCap, text: 'Continuously learning new technologies & best practices', color: 'text-accent-pink' },
              ].map(({ icon: Icon, text, color }, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-5 h-5 flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="glass-card p-4 text-center rounded-2xl"
                >
                  <span className="text-xl mb-1 block">{stat.icon}</span>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
