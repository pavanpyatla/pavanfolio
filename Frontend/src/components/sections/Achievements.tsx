import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../../data/portfolio';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="section-padding bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-20 dark:opacity-10" />

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary-400 tracking-[0.2em] uppercase mb-3 block">
            Milestones & More
          </span>
          <h2 className="section-heading">
            Achievements & <span className="gradient-text">Stats</span>
          </h2>
          <p className="section-subtitle">
            Hackathons, coding milestones, and continuous learning that drive my growth.
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-6 rounded-2xl card-hover relative overflow-hidden group"
            >
              {/* Gradient bg effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${achievement.color.includes('yellow') ? '#fbbf24' : achievement.color.includes('green') ? '#34d399' : '#60a5fa'}, ${achievement.color.includes('orange') ? '#f97316' : achievement.color.includes('emerald') ? '#10b981' : '#6366f1'})`,
                }}
              >
                {achievement.icon}
              </motion.div>

              <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-base leading-snug">
                {achievement.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {achievement.description}
              </p>

              {achievement.date && (
                <span className="mt-4 inline-block text-xs font-mono text-gray-400 dark:text-gray-600">
                  // {achievement.date}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* GitHub contribution visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 rounded-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900 dark:text-white">GitHub Activity</h3>
            <a
              href="https://github.com/pavanpyatla"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-primary-400 hover:underline"
            >
              @pavanpyatla
            </a>
          </div>

          {/* Contribution grid visualization */}
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {Array.from({ length: 52 }, (_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }, (_, dayIndex) => {
                    const intensity = Math.random();
                    const level = intensity < 0.4 ? 0 : intensity < 0.6 ? 1 : intensity < 0.8 ? 2 : intensity < 0.9 ? 3 : 4;
                    const colors = [
                      'bg-gray-200 dark:bg-gray-800',
                      'bg-primary-200 dark:bg-primary-900',
                      'bg-primary-400 dark:bg-primary-700',
                      'bg-primary-500 dark:bg-primary-500',
                      'bg-primary-600 dark:bg-primary-400',
                    ];
                    return (
                      <motion.div
                        key={dayIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (weekIndex * 7 + dayIndex) * 0.001 }}
                        whileHover={{ scale: 1.5 }}
                        className={`w-3 h-3 rounded-sm ${colors[level]} cursor-pointer transition-transform`}
                        title={`${level * 2} contributions`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 mt-3">
            <span className="text-xs text-gray-400">Less</span>
            {['bg-gray-200 dark:bg-gray-800', 'bg-primary-200 dark:bg-primary-900', 'bg-primary-400', 'bg-primary-500', 'bg-primary-600'].map((c, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
            ))}
            <span className="text-xs text-gray-400">More</span>
          </div>
        </motion.div>

        {/* DSA stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 glass-card p-6 rounded-2xl"
        >
          <h3 className="font-bold text-gray-900 dark:text-white mb-6">DSA Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { platform: 'GeeksforGeeks', count: '100+', color: 'bg-green-500', label: 'Problems Solved' },
              { platform: 'Topics Mastered', count: '7+', color: 'bg-blue-500', label: 'DSA Topics' },
              { platform: 'Hackathons', count: '1+', color: 'bg-yellow-500', label: 'Participated' },
              { platform: 'Streak', count: '30+', color: 'bg-orange-500', label: 'Days Active' },
            ].map((stat, i) => (
              <motion.div
                key={stat.platform}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50"
              >
                <div
                  className={`w-2 h-8 ${stat.color} rounded mx-auto mb-3 opacity-80`}
                  style={{ height: `${30 + Number(stat.count.replace('+', '')) / 3}px`, maxHeight: '60px' }}
                />
                <p className="text-2xl font-black text-gray-900 dark:text-white">{stat.count}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
                <p className="text-xs font-mono text-gray-400 dark:text-gray-600 mt-0.5">{stat.platform}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
