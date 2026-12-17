export const PROFILE = {
  name: 'Prashant Menaria',
  initials: 'PM',
  role: 'AI & ML Developer',
  degree: 'B.Tech in Computer Science Engineering',
  graduation: 'May 2027',
  location: 'Udaipur, Rajasthan',
  availability: "B.Tech CSE '27 • Open to Internships & SWE Roles",
  summary:
    'Computer Science undergraduate with hands-on experience developing full-stack web applications and AI-powered software using React.js, Node.js, Express.js, Flask, and Python. Passionate about software engineering, problem solving, and building scalable applications through practical projects and continuous learning.',
  email: 'prashantmenaria77@gmail.com',
  phone: '+91-9664181232',
  portraitImage: `${import.meta.env.BASE_URL}images/prashant-portrait.jpg`,
  heroImage: `${import.meta.env.BASE_URL}images/hero-workspace.jpg`,
  // Update these URLs with your exact GitHub & LinkedIn profile links
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/in/',
};

export const HIGHLIGHTS = [
  { label: 'Core Focus', value: 'AI & ML Systems' },
  { label: 'Expected Grad', value: 'May 2027' },
  { label: 'Projects Built', value: '4 Featured' },
  { label: 'Internships & Sims', value: '4 Completed' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'Flask', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Deep Learning'],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud, DevOps & Core CS',
    skills: ['Docker', 'AWS (Fundamentals)', 'Git', 'GitHub', 'Postman', 'DSA', 'OOP', 'DBMS'],
  },
];

export const PROJECTS = [
  {
    id: 'ai-news',
    title: 'AI News Aggregator',
    subtitle: 'Real-Time AI-Curated News & Summarization Platform',
    date: 'Dec 2026',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-ai-news.jpg`,
    description:
      'An intelligent news aggregation platform that fetches, categorizes, and summarizes the latest tech and global stories using AI pipelines for distraction-free reading.',
    highlights: [
      'Aggregates multi-source news feeds in real time with topic filtering and clean editorial card layouts.',
      'Generates concise AI-powered article summaries and key takeaways to speed up daily reading.',
      'Built with a responsive modern frontend and RESTful backend API integration.',
    ],
    tech: ['React.js', 'Python', 'LLM APIs', 'REST APIs', 'Tailwind CSS'],
    githubUrl: 'https://github.com/',
    liveUrl: '',
  },
  {
    id: 'leadgerx',
    title: 'LeadgerX',
    subtitle: 'AI-Powered Business Management & Digital Ledger Platform',
    date: 'Jul 2026',
    category: 'Full-Stack',
    image: `${import.meta.env.BASE_URL}images/project-leadgerx.jpg`,
    description:
      'A full-stack business management platform built to streamline customers, inventory, transactions, and Udhaar records for small businesses.',
    highlights: [
      'Designed responsive dashboards with real-time analytics, inventory monitoring, customer management, and financial record tracking.',
      'Built RESTful APIs with Express.js and JWT authentication integrated seamlessly with a React frontend for CRUD operations.',
      'Exploring containerization with Docker and cloud deployment workflows on AWS.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/',
    liveUrl: '',
  },
  {
    id: 'pdbot',
    title: 'AI PDF Chatbot (PDBOT)',
    subtitle: 'Intelligent Document Question-Answering Application',
    date: 'Aug 2025',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-pdbot.jpg`,
    description:
      'An AI-powered document Q&A web application that lets users upload PDF documents and receive fast, contextual answers in natural language.',
    highlights: [
      'Built a Python Flask backend for document upload handling, PDF text extraction via PyPDF2, and LLM-based response generation.',
      'Integrated OpenRouter APIs to deliver natural language interactions over uploaded documents.',
      'Applied and explored deep learning concepts alongside TensorFlow and PyTorch.',
    ],
    tech: ['Python', 'Flask', 'OpenRouter API', 'PyPDF2', 'TensorFlow', 'PyTorch'],
    githubUrl: 'https://github.com/',
    liveUrl: '',
  },
  {
    id: 'movie-rec',
    title: 'Movie Recommendation Engine',
    subtitle: 'Content-Based ML Recommendation System',
    date: 'May 2025',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-movie.jpg`,
    description:
      'A content-based movie recommendation system engineered during a 3-day college hackathon in a four-member collaborative team.',
    highlights: [
      'Processed and analyzed movie metadata datasets using Python, Pandas, and NumPy.',
      'Applied similarity-based machine learning techniques with Scikit-learn to generate relevant movie recommendations.',
      'Collaborated with Git following structured software development workflows under hackathon deadlines.',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning', 'Git'],
    githubUrl: 'https://github.com/',
    liveUrl: '',
  },
];

export const EXPERIENCES = [
  {
    id: 'techno-hackathons',
    role: 'Hackathons & Technical Competitions',
    organization: 'Techno India NJR College',
    location: 'Udaipur',
    period: '2025',
    type: 'Competition',
    description:
      'Participated in multiple college hackathons and technical competitions focused on rapid web development, teamwork, and practical problem solving.',
  },
  {
    id: 'ibm-cyber',
    role: 'Cybersecurity Fundamentals Intern',
    organization: 'IBM SkillsBuild & CSRBOX',
    location: 'Academic Internship',
    period: 'Jun 2024',
    type: 'Internship',
    description:
      'Completed a 2-week academic internship covering core cybersecurity principles, digital security practices, and threat awareness.',
  },
  {
    id: 'deloitte-forage',
    role: 'Data Analytics Job Simulation',
    organization: 'Deloitte Australia (Forage)',
    location: 'Virtual',
    period: 'May 2024',
    type: 'Simulation',
    description:
      'Completed a virtual data analytics simulation focused on data interpretation, visualization, and generating actionable business insights.',
  },
  {
    id: 'shadowfox',
    role: 'Web Development Intern',
    organization: 'ShadowFox',
    location: 'Remote',
    period: '2024',
    type: 'Internship',
    description:
      'Worked on frontend web development projects using modern web technologies and responsive design principles across screen sizes.',
  },
];
