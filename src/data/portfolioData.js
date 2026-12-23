export const PROFILE = {
  name: 'Prashant Menaria',
  initials: 'PM',
  role: 'AI & ML Developer',
  degree: 'B.Tech in Computer Science Engineering',
  graduation: 'May 2027',
  location: 'Udaipur, Rajasthan',
  availability: "B.Tech CSE '27 • Open to AI/ML & GenAI Roles",
  summary:
    'Computer Science undergraduate with hands-on experience building AI-powered applications, machine learning solutions, and intelligent automation systems using Python. Passionate about Generative AI, LLMs, and multi-agent AI systems.',
  email: 'prashantmenaria77@gmail.com',
  phone: '+91-9664181232',
  portraitImage: `${import.meta.env.BASE_URL}images/prashant-portrait.jpg`,
  heroImage: `${import.meta.env.BASE_URL}images/hero-workspace.jpg`,
  github: 'https://github.com/mrdebug0',
  linkedin: 'https://linkedin.com/in/',
};

export const HIGHLIGHTS = [
  { label: 'Core Focus', value: 'GenAI & Multi-Agent' },
  { label: 'Expected Grad', value: 'May 2027' },
  { label: 'Featured Builds', value: '4 AI Systems' },
  { label: 'Virtual Experience', value: '2 Completed' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Python', 'SQL'],
  },
  {
    id: 'ml-ds',
    title: 'Machine Learning & Data Science',
    skills: [
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Data Preprocessing',
      'Feature Engineering',
      'Exploratory Data Analysis',
      'Model Evaluation',
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    skills: ['TensorFlow', 'PyTorch', 'Neural Networks', 'Deep Learning Fundamentals'],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLMs',
    skills: [
      'LLM Integration',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'Vector Databases',
      'AI Agents',
      'Gemini API',
      'OpenRouter API',
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    skills: ['Flask', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    id: 'devops-tools',
    title: 'Cloud, DevOps & Tools',
    skills: ['Docker', 'Git', 'GitHub', 'CI/CD Fundamentals', 'Jupyter Notebook', 'VS Code', 'Postman'],
  },
];

export const AI_ARCHITECTURE_PILLARS = [
  {
    id: 'multi-agent',
    label: 'Multi-Agent Orchestration',
    tag: 'AsyncIO • Pydantic • State Machines',
    headline: 'Supervisor-led parallel agent workflows with bounded quality loops.',
    description:
      'Instead of brittle single-prompt chains, I design typed agent graphs where a supervisor delegates tasks concurrently, tracks shared workflow state, and routes outputs through reviewer-driven refinement.',
    steps: [
      { title: 'Supervisor Planner', detail: 'Decomposes goals & assigns typed sub-tasks' },
      { title: 'Parallel Workers', detail: 'AsyncIO execution with fault-tolerant retries' },
      { title: 'Shared State Store', detail: 'Pydantic-validated schemas across turns' },
      { title: 'Reviewer Loop', detail: 'Bounded revision cycles until threshold met' },
    ],
  },
  {
    id: 'research-rag',
    label: 'RAG & Research Automation',
    tag: 'Gemini API • Embeddings • PostgreSQL',
    headline: 'From noisy raw feeds & PDFs to structured, deduplicated intelligence.',
    description:
      'I build end-to-end ingestion pipelines that extract transcripts, research blogs, and PDF text, rank relevance via LLMs with structured outputs, and persist clean state in relational or vector stores.',
    steps: [
      { title: 'Multi-Source Ingest', detail: 'YouTube RSS, blogs, transcripts & PDFs' },
      { title: 'Deduplication', detail: 'PostgreSQL / SQLAlchemy persistence layer' },
      { title: 'LLM Analysis', detail: 'Gemini & OpenRouter structured ranking' },
      { title: 'Actionable Output', detail: 'Automated HTML digests & Q&A responses' },
    ],
  },
  {
    id: 'ai-backend',
    label: 'Production AI Backends',
    tag: 'FastAPI • Flask • Docker',
    headline: 'Clean Python APIs built for reliability, validation, and scale.',
    description:
      'AI features only matter when shipped in dependable software. I pair FastAPI/Flask backends and strict Pydantic validation with Dockerized workflows and CI/CD fundamentals.',
    steps: [
      { title: 'Typed API Layer', detail: 'FastAPI / Flask REST endpoints' },
      { title: 'Schema Guards', detail: 'Pydantic validation & graceful fallbacks' },
      { title: 'Relational + NoSQL', detail: 'PostgreSQL, MongoDB & MySQL storage' },
      { title: 'Container Delivery', detail: 'Dockerized builds & CI/CD pipelines' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'agentflowai',
    title: 'AgentFlowAI',
    subtitle: 'Multi-Agent AI Orchestration Platform',
    date: 'Dec 2026',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-agentflow.jpg`,
    description:
      'A multi-agent orchestration platform featuring supervisor-based task delegation, parallel agent execution, and shared workflow state with fault-tolerant, reviewer-driven refinement.',
    problem:
      'Single-LLM prompts struggle on complex multi-step engineering and research workflows, often hallucinating or failing silently without structured state management or validation.',
    solution:
      'Engineered an asynchronous Python orchestration runtime using AsyncIO and Pydantic where a supervisor agent delegates specialized subtasks in parallel, maintains shared typed state, and enforces reviewer-driven iterative refinement.',
    architecture: [
      { step: '01. Task Intake', detail: 'Supervisor parses user objective into an execution DAG.' },
      { step: '02. Parallel Dispatch', detail: 'AsyncIO dispatches independent worker agents concurrently.' },
      { step: '03. Shared State', detail: 'Pydantic schemas enforce typed inter-agent communication.' },
      { step: '04. Reviewer Loop', detail: 'Bounded revision cycles verify quality and recover from faults.' },
    ],
    highlights: [
      'Developing a multi-agent orchestration platform featuring supervisor-based task delegation, parallel agent execution, and shared workflow state.',
      'Implementing structured agent communication using Pydantic schemas for predictable handoffs and validation.',
      'Built fault-tolerant execution and reviewer-driven iterative refinement with bounded revision loops to prevent infinite cycles.',
    ],
    impact: 'Enables reliable multi-step AI automation with parallel throughput and deterministic state boundaries.',
    tech: ['Python', 'AsyncIO', 'LLMs', 'Pydantic', 'Multi-Agent Systems'],
    githubUrl: 'https://github.com/mrdebug0',
    liveUrl: '',
  },
  {
    id: 'ai-news',
    title: 'AI News Aggregator',
    subtitle: 'AI-Powered Research Automation Pipeline',
    date: 'Dec 2026',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-ai-news.jpg`,
    description:
      'An automated AI research pipeline integrating YouTube RSS feeds, OpenAI and Anthropic research blogs, and transcript extraction with Gemini-powered ranking and HTML newsletter delivery.',
    problem:
      'Keeping up with daily AI research across video channels, technical blogs, and announcements requires manual scanning across scattered sources and leads to duplicate noise.',
    solution:
      'Built an automated Python ingestion pipeline that pulls YouTube RSS feeds, transcripts, and OpenAI/Anthropic research updates, ranks them with Gemini, deduplicates in PostgreSQL, and sends curated HTML briefings via Resend.',
    architecture: [
      { step: '01. Feed Harvesting', detail: 'Ingests YouTube RSS feeds, transcripts & AI research blogs.' },
      { step: '02. Deduplication', detail: 'PostgreSQL + SQLAlchemy tracks seen items cleanly.' },
      { step: '03. Gemini Ranking', detail: 'Structured Pydantic outputs score & summarize key updates.' },
      { step: '04. HTML Digest', detail: 'Resend delivers formatted automated research newsletters.' },
    ],
    highlights: [
      'Built an automated AI news pipeline integrating YouTube RSS feeds, OpenAI and Anthropic research blogs, and transcript extraction.',
      'Integrated Gemini API with Pydantic for structured content analysis, summarization, and relevance ranking.',
      'Implemented PostgreSQL with SQLAlchemy for persistent storage/deduplication and Resend for automated HTML newsletter delivery.',
    ],
    impact: 'Automates daily AI research curation end-to-end from raw multi-source feeds to inbox-ready digests.',
    tech: ['Python', 'Gemini API', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'Resend'],
    githubUrl: 'https://github.com/mrdebug0',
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
      'An AI-powered business management platform that scans bills and invoices, extracts product and pricing details, and automates inventory, Udhaar tracking, and financial summaries.',
    problem:
      'Small businesses spend hours manually entering paper bills and tracking customer credit (Udhaar), leading to inventory mismatches and delayed payment visibility.',
    solution:
      'Built a unified digital ledger platform with intelligent bill/invoice scanning that extracts product names, quantities, and amounts to auto-populate inventory, transaction history, and Udhaar analytics.',
    architecture: [
      { step: '01. Bill Scan', detail: 'Uploads bills/invoices and extracts item, qty & amount fields.' },
      { step: '02. Auto-Sync', detail: 'Populates inventory levels and transaction records automatically.' },
      { step: '03. Udhaar Engine', detail: 'Tracks customer ledgers, credit balances & payment status.' },
      { step: '04. Analytics API', detail: 'JWT-secured REST APIs serve live financial summaries.' },
    ],
    highlights: [
      'Developing an AI-powered bill and invoice scanner that extracts product names, quantities, and amounts to auto-populate transaction and inventory records.',
      'Implementing customer ledger management, automated Udhaar tracking, payment status monitoring, and transaction history.',
      'Built JWT-authenticated REST APIs, MongoDB persistence, and containerized workflows with Docker.',
    ],
    impact: 'Eliminates manual invoice entry and gives small businesses instant visibility into credit and stock.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/mrdebug0',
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
      'An AI-powered document Q&A web application that lets users upload PDF documents and receive fast, contextual answers through a Flask backend and modern LLM APIs.',
    problem:
      'Extracting specific answers from long technical PDFs, reports, and study material manually via keyword search is slow and misses semantic context.',
    solution:
      'Developed a Flask-powered PDF parsing and Q&A engine using PyPDF2 for document text extraction and OpenRouter LLM integration for natural-language conversational responses.',
    architecture: [
      { step: '01. PDF Upload', detail: 'Validates and ingests uploaded multi-page PDF documents.' },
      { step: '02. Text Extraction', detail: 'PyPDF2 parses & structures raw page content cleanly.' },
      { step: '03. Context Prompt', detail: 'Constructs grounded context windows for accurate Q&A.' },
      { step: '04. LLM Response', detail: 'OpenRouter API returns natural-language contextual answers.' },
    ],
    highlights: [
      'Developed an AI-powered document question-answering application enabling users to upload PDF documents and receive contextual responses.',
      'Built a Flask backend for document processing, PDF text extraction via PyPDF2, and LLM-based response generation.',
      'Integrated OpenRouter APIs alongside foundational exploration of TensorFlow and PyTorch.',
    ],
    impact: 'Turns static multi-page PDFs into interactive, queryable knowledge bases in seconds.',
    tech: ['Python', 'Flask', 'OpenRouter API', 'PyPDF2', 'TensorFlow', 'PyTorch'],
    githubUrl: 'https://github.com/mrdebug0',
    liveUrl: '',
  },
];

export const EXPERIENCES = [
  {
    id: 'deloitte-forage',
    role: 'Data Analytics Job Simulation',
    organization: 'Deloitte Australia (Forage)',
    location: 'Virtual Experience',
    period: 'Certification',
    type: 'Simulation',
    description:
      'Completed a virtual data analytics job simulation focused on data interpretation, analytical modeling, visualization, and generating actionable business insights.',
  },
  {
    id: 'ibm-cyber',
    role: 'Cybersecurity Fundamentals Internship',
    organization: 'IBM SkillsBuild & CSRBOX',
    location: 'Academic Internship',
    period: 'Certification',
    type: 'Internship',
    description:
      'Successfully completed an academic internship covering core cybersecurity principles, digital security practices, and threat awareness.',
  },
];
