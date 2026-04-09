import type { Project, SkillCategory, Achievement, Certification } from '../types';

export const personalInfo = {
  name: 'Pavan Pyatla',
  title: 'Full Stack Developer',
  subtitle: 'MERN | Spring Boot | AI Enthusiast',
  email: 'pavanpyatla30@gmail.com',
  phone: '+91-8465848609',
  location: 'Jalandhar, India',
  github: 'https://github.com/pavanpyatla',
  linkedin: 'https://www.linkedin.com/in/pavanpyatla/',
  resumeUrl: '/resume.pdf',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    university: 'Lovely Professional University',
    period: 'Aug 2023 – Present',
    location: 'Jalandhar, India',
    courses: 'Web Development, Operating Systems, Artificial Intelligence, Machine Learning, Databases',
  },
  experience: {
    role: 'Trainee – Full Stack Development',
    company: 'NxtWave CCBP 4.0 Program',
    period: 'Jan 2025 – Present',
    highlights: [
      'Completed the NxtWave CCBP 4.0 program, learning HTML, CSS, JavaScript, Python, React, and SQL to build modern web applications.',
      'Developed multiple responsive web applications and real-world projects through hands-on training and practical assignments.',
      'Practiced data structures, algorithms, and backend development using Python, including API integration and database management.',
    ],
  },
  bio: "I'm a Full Stack Developer and Computer Science Engineering student at LPU. I build production-ready web applications using the MERN stack and Spring Boot, with experience integrating AI (Gemini API). I'm passionate about writing clean code and solving complex problems.",
  typingRoles: [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'Spring Boot Developer',
    'AI Enthusiast',
    'Problem Solver',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500',
    skills: ['Java', 'JavaScript', 'SQL', 'Python'],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '🎨',
    color: 'from-violet-500 to-purple-500',
    skills: ['Flask', 'React', 'Node.js', 'Bootstrap'],
  },
  {
    category: 'Databases',
    icon: '⚙️',
    color: 'from-emerald-500 to-teal-500',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    category: 'Cloud & Systems',
    icon: '☁️',
    color: 'from-orange-500 to-amber-500',
    skills: ['AWS', 'Linux', 'Windows'],
  },
  {
    category: 'Tools',
    icon: '🛠️',
    color: 'from-pink-500 to-rose-500',
    skills: ['Git', 'GitHub', 'Visual Studio'],
  },
];

export const techIcons: Record<string, string> = {
  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  'Spring Boot': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  'AWS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  'Flask': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
  'Bootstrap': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
};

export const projects: Project[] = [
  {
    id: 'smart-campus',
    title: 'Smart Campus Student Platform',
    description: 'AI-Powered Campus Management System with Gemini AI Chatbot.',
    longDescription:
      'A full-stack campus platform that enables students to report campus issues, discover study partners, and interact with an AI-powered campus assistant. Built backend REST APIs using Java Spring Boot for complaint management, study partner matching, and secure user authentication. Implemented a complaint tracking system with image uploads and status workflow (Submitted → In Progress → Resolved). Integrated Gemini AI API to power an intelligent chatbot that answers campus-related queries.',
    techStack: ['React', 'Java', 'Spring Boot', 'MongoDB', 'Tailwind CSS', 'JWT', 'Gemini AI'],
    githubUrl: 'https://github.com/pavanpyatla/Smart-Campus',
    liveUrl: 'https://smart-campus-pearl-beta.vercel.app/',
    image: '/smart-campus.png',
    featured: true,
    color: 'from-blue-500 to-indigo-600',
    icon: '🏫',
  },
  {
    id: 'clean-india',
    title: 'CleanIndia – Civic Issue Reporting',
    description: 'Geospatial Civic Issue Reporting Platform (Team Project).',
    longDescription:
      'A full-stack civic issue reporting platform allowing users to report public issues such as potholes, garbage, and drainage problems. Implemented interactive location visualization using Leaflet and OpenStreetMap to display reported issues on a map. Developed complaint lifecycle tracking (Pending → In Progress → Resolved) with MongoDB Atlas backend. Collaborated with a teammate using GitHub for version control and modular feature development.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Leaflet'],
    githubUrl: 'https://github.com/pavanpyatla/cleanindia',
    liveUrl: 'https://cleanindia-two.vercel.app/',
    image: '/clean-india.png',
    featured: true,
    color: 'from-emerald-500 to-teal-600',
    icon: '🌍',
  },
  {
    id: 'rent-equip',
    title: 'RentEquip – Equipment Rental Platform',
    description: 'Full-Stack MERN Equipment Rental App with JWT Auth.',
    longDescription:
      'A full-stack MERN equipment rental platform where users can browse equipment and submit rental requests online. Implemented secure authentication using JWT and bcrypt with protected routes and user session management. Built rental request workflows including equipment selection, date scheduling, and contact details submission. Designed responsive UI components and integrated REST APIs for efficient rental management.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Axios'],
    githubUrl: 'https://github.com/pavanpyatla/equipment-rental-website',
    liveUrl: 'https://frontend-teal-one-53.vercel.app/',
    image: '/rent-equip.png',
    featured: true,
    color: 'from-orange-500 to-red-600',
    icon: '🚜',
  },
];

export const achievements: Achievement[] = [
  {
    title: 'Convolve 4.0 – National AI/ML Hackathon (IIT Consortium)',
    description:
      'Cleared the competitive screening round of a pan-IIT AI/ML hackathon, demonstrating strong analytical and problem-solving skills.',
    icon: '🏆',
    color: 'from-yellow-400 to-orange-500',
    date: '2024',
  },
  {
    title: 'Data Structures & Algorithms – GeeksforGeeks',
    description:
      'Solved DSA problems to strengthen algorithmic thinking, coding efficiency, and problem-solving ability.',
    icon: '💡',
    color: 'from-green-400 to-emerald-500',
    date: 'Present',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    icon: '☁️',
    color: 'from-red-500 to-rose-600',
    year: 'Mar 2026',
    fileUrl: '/certificates/Oracle%20AI.pdf',
  },
  {
    title: 'Data Structures & Algorithms',
    issuer: 'neocolab.ai',
    icon: '🧠',
    color: 'from-purple-500 to-pink-600',
    year: '2024',
    fileUrl: '/certificates/DSAneocolab.ai.pdf',
  },
  {
    title: 'C++ Programming Mastery',
    issuer: 'neocolab.ai',
    icon: '💻',
    color: 'from-blue-400 to-cyan-500',
    year: '2024',
    fileUrl: '/certificates/CPP%20neocolab.ai.pdf',
  },
  {
    title: 'Python Programming',
    issuer: 'neocolab.ai',
    icon: '🐍',
    color: 'from-yellow-400 to-amber-500',
    year: '2024',
    fileUrl: '/certificates/Python%20Programming.pdf',
  },
  {
    title: 'Database Management Systems',
    issuer: 'neocolab.ai',
    icon: '🗄️',
    color: 'from-emerald-500 to-teal-600',
    year: '2024',
    fileUrl: '/certificates/oracle%20DBMS.pdf',
  },
  {
    title: 'Generative AI Foundations',
    issuer: 'neocolab.ai',
    icon: '🤖',
    color: 'from-blue-500 to-indigo-600',
    year: '2024',
    fileUrl: '/certificates/Generative%20AI.pdf',
  },
  {
    title: 'DTU Hackathon Participant',
    issuer: 'DTU',
    icon: '🏆',
    color: 'from-orange-500 to-yellow-500',
    year: '2024',
    fileUrl: '/certificates/DTU%20Hackthon.pdf',
  },
  {
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    icon: '🏅',
    color: 'from-blue-500 to-cyan-600',
    year: 'Oct 2023',
    fileUrl: '/certificates/freecodecamp%20certificate.pdf',
  },
];

export const stats = [
  { label: 'Projects Built', value: '5+', icon: '🚀', color: 'text-accent-purple' },
  { label: 'Certifications', value: '8', icon: '🏆', color: 'text-accent-pink' },
  { label: 'Technologies', value: '15+', icon: '🛠️', color: 'text-accent-emerald' },
  { label: 'Hackathons', value: '1+', icon: '💡', color: 'text-accent-blue' },
];
