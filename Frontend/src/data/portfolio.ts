import type { Project, SkillCategory, Achievement, Certification } from '../types';

export const personalInfo = {
  name: 'Pavan Pyatla',
  title: 'Full Stack Developer',
  subtitle: 'MERN Stack | DSA Enthusiast',
  email: 'pavanpyatla30@gmail.com',
  phone: '+91-8465848609',
  location: 'Phagwara, Punjab, India',
  github: 'https://github.com/pavanpyatla',
  linkedin: 'https://www.linkedin.com/in/pavanpyatla/',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    university: 'Lovely Professional University',
    period: 'Aug 2023 – Present',
    location: 'Phagwara, Punjab, India',
  },
  bio: "I'm a Computer Science Engineering student at LPU with a strong passion for Full Stack Web Development and Data Structures & Algorithms. I build production-ready MERN stack applications and constantly sharpen my problem-solving skills. My goal is to create impactful software that solves real-world problems.",
  typingRoles: [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'DSA Enthusiast',
    'Problem Solver',
    'React Developer',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500',
    skills: ['C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: 'from-violet-500 to-purple-500',
    skills: ['React.js', 'Tailwind CSS', 'TypeScript', 'HTML/CSS', 'Responsive Design'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'from-emerald-500 to-teal-500',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Auth'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-orange-500 to-amber-500',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Cloudinary'],
  },
  {
    category: 'Core Concepts',
    icon: '🧠',
    color: 'from-pink-500 to-rose-500',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'Problem Solving', 'System Design'],
  },
];

export const techIcons: Record<string, string> = {
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
};

export const projects: Project[] = [
  {
    id: 'cleanify',
    title: 'Cleanify',
    description: 'Campus Cleanliness Management System',
    longDescription:
      'A full-stack MERN application that empowers students to report waste issues on campus with image evidence. Features a complete issue lifecycle from reporting to resolution, with role-based access for students and administrators.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Tailwind CSS'],
    githubUrl: 'https://github.com/pavanpyatla',
    liveUrl: undefined,
    featured: true,
    color: 'from-emerald-500 to-teal-600',
    icon: '🌿',
  },
  {
    id: 'equipment-rental',
    title: 'Equipment Rental Platform',
    description: 'Full-Stack Equipment Rental Website',
    longDescription:
      'A comprehensive equipment rental platform with multi-step booking flow, reusable React components, and RESTful APIs. Supports equipment management and MongoDB data storage.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    githubUrl: 'https://github.com/pavanpyatla',
    liveUrl: undefined,
    featured: true,
    color: 'from-blue-500 to-indigo-600',
    icon: '🔧',
  },
];

export const achievements: Achievement[] = [
  {
    title: 'Convolve 4.0 – National AI/ML Hackathon',
    description:
      'Cleared the competitive screening round of Convolve 4.0, a National AI/ML Hackathon organized by the IIT Consortium, demonstrating strong analytical thinking and problem-solving skills.',
    icon: '🏆',
    color: 'from-yellow-400 to-orange-500',
    date: '2024',
  },
  {
    title: '100+ DSA Problems Solved',
    description:
      'Solved over 100 Data Structures and Algorithms problems on GeeksforGeeks, consistently improving coding efficiency and algorithmic thinking.',
    icon: '💡',
    color: 'from-green-400 to-emerald-500',
    date: '2024',
  },
  {
    title: 'Java Bootcamp – LPU',
    description:
      'Completed an intensive Java Bootcamp at Lovely Professional University, mastering advanced DSA topics including Two Pointer Technique, Sliding Window, Recursion, Backtracking, and Time Complexity Analysis.',
    icon: '☕',
    color: 'from-blue-400 to-indigo-500',
    date: '2024',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Master Generative AI & AI Tools',
    issuer: 'Udemy',
    icon: '🤖',
    color: 'from-purple-500 to-violet-600',
    year: '2024',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    icon: '🏅',
    color: 'from-green-500 to-emerald-600',
    year: '2023',
  },
  {
    title: 'Full Stack Web Development Training',
    issuer: 'NxtWave',
    icon: '⚡',
    color: 'from-blue-500 to-cyan-600',
    year: '2023',
  },
];

export const stats = [
  { label: 'DSA Problems Solved', value: '100+', icon: '💻', color: 'text-primary-400' },
  { label: 'Projects Built', value: '5+', icon: '🚀', color: 'text-accent-purple' },
  { label: 'Certifications', value: '3', icon: '🏆', color: 'text-accent-pink' },
  { label: 'Technologies Used', value: '15+', icon: '🛠️', color: 'text-accent-emerald' },
];
