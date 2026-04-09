import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, Rocket } from 'lucide-react';
import { personalInfo, stats } from '../../data/portfolio';

const About: React.FC = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-gray-950 py-20 px-6 md:px-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            Get to know me
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            About <span className="bg-gradient-to-r from-primary-400 to-accent-purple bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A passionate developer who loves turning complex problems into elegant solutions.
          </p>
        </motion.div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Large image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-6 bg-gradient-to-br from-primary-500/15 via-accent-purple/15 to-accent-pink/15 rounded-3xl blur-2xl" />
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative"
              >
                <div className="w-64 h-72 sm:w-72 sm:h-80 rounded-2xl overflow-hidden ring-4 ring-white/10 shadow-2xl">
                  <img
                    src="/pavan-about.jpg"
                    alt="Pavan Pyatla"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                {/* Status dot */}
                <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-emerald-400 border-4 border-gray-950 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-950">✓</span>
                </div>
              </motion.div>
            </div>

            {/* Info cards below image */}
            <div className="flex flex-col gap-3 w-full max-w-sm">
              {[
                { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE • LPU', sub: personalInfo.education.period, color: 'text-primary-400' },
                { icon: MapPin, label: 'Location', value: personalInfo.location, color: 'text-accent-purple' },
                { icon: Code2, label: 'Focus', value: 'MERN Stack + Spring Boot', color: 'text-accent-pink' },
              ].map(({ icon: Icon, label, value, sub, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <div className={`w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="text-sm font-semibold text-white">{value}{sub && <span className="text-gray-500 ml-2 font-normal text-xs">{sub}</span>}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-5">
                Building Tomorrow's{' '}
                <span className="bg-gradient-to-r from-primary-400 to-accent-purple bg-clip-text text-transparent">Web Applications</span>
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-gray-400 leading-relaxed">
                Beyond code, I thrive on the challenge of algorithmic problem-solving. With problems 
                solved on GeeksforGeeks and training in advanced DSA topics, I bring 
                both <span className="text-white font-medium">engineering discipline</span> and{' '}
                <span className="text-white font-medium">creative thinking</span> to every project.
              </p>
            </div>

            {/* What I focus on */}
            <div className="flex flex-col gap-3">
              {[
                { icon: Rocket, text: 'Building full-stack MERN applications from scratch', color: 'text-primary-400' },
                { icon: Code2, text: 'Solving complex DSA problems & optimizing algorithms', color: 'text-accent-purple' },
                { icon: GraduationCap, text: 'Continuously learning new technologies & best practices', color: 'text-accent-pink' },
              ].map(({ icon: Icon, text, color }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, ease: 'easeOut' as const }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-5 h-5 flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <p className="text-sm text-gray-400">{text}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center"
                >
                  <span className="text-xl mb-1 block">{stat.icon}</span>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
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
