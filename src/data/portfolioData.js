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
  { label: 'Core Stack', value: 'Python & GenAI' },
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
    role: 'AI Systems Architect',
    status: 'Active Build',
    date: 'Dec 2026',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-agentflow.jpg`,
    description:
      'An asynchronous multi-agent orchestration engine where a supervisor agent decomposes complex goals, dispatches specialized workers in parallel via AsyncIO, enforces typed Pydantic state handoffs, and runs reviewer-driven bounded revision loops.',
    metrics: [
      { label: 'Concurrency', value: 'AsyncIO Parallel' },
      { label: 'Contracts', value: 'Pydantic Typed' },
      { label: 'Safety', value: 'Bounded Loops' },
    ],
    problem:
      'Single-prompt LLM wrappers break down on multi-step engineering and analytical tasks: context balloons quickly, independent subtasks execute sequentially (high latency), untyped JSON handoffs cause silent failures, and self-correction loops can spiral indefinitely.',
    solution:
      'Architected a supervisor-worker orchestration platform in Python using AsyncIO and Pydantic v2. A central Supervisor decomposes user objectives into a typed execution graph, runs independent worker agents concurrently against a shared state store, and enforces a Reviewer agent with strict max-iteration bounds and fault isolation.',
    deepDive:
      'Every agent boundary in AgentFlowAI is treated like a typed microservice contract. Instead of passing raw conversational prose between agents, each worker reads from and writes to a strongly-typed Pydantic WorkflowState object. When a worker encounters a transient LLM error or schema mismatch, isolated retry policies handle recovery without crashing sibling tasks running in asyncio.gather(). Finally, the Reviewer node scores outputs against explicit acceptance criteria and triggers targeted revision passes up to a configurable max_revisions ceiling.',
    architecture: [
      {
        step: '01. Supervisor Planner',
        component: 'Goal Decomposer',
        techTag: 'LLM + Pydantic',
        detail: 'Parses incoming objectives into typed subtasks, dependency edges, and worker assignments.',
      },
      {
        step: '02. Parallel Worker Pool',
        component: 'Async Runtime',
        techTag: 'Python AsyncIO',
        detail: 'Executes independent research, synthesis, and verification agents concurrently with isolated fault handling.',
      },
      {
        step: '03. Shared State Bus',
        component: 'Typed Memory',
        techTag: 'Pydantic Models',
        detail: 'Maintains deterministic shared workflow state, execution traces, and intermediate artifacts across hops.',
      },
      {
        step: '04. Reviewer Loop',
        component: 'Quality Gate',
        techTag: 'Bounded Revisions',
        detail: 'Evaluates worker outputs against rubric criteria and loops back only on gaps within a strict iteration cap.',
      },
    ],
    challenges: [
      {
        title: 'Preventing Infinite Self-Critique Loops',
        fix: 'Implemented bounded revision counters (`max_revisions`) and explicit state convergence checks so the Reviewer terminates cleanly with the best verified output.',
      },
      {
        title: 'Unpredictable LLM Output Formats Across Hops',
        fix: 'Enforced strict Pydantic schema validation on every inter-agent handoff with targeted repair prompts when a payload fails validation.',
      },
    ],
    highlights: [
      'Developing a multi-agent orchestration platform featuring supervisor-based task delegation, parallel agent execution, and shared workflow state.',
      'Implementing structured agent communication using Pydantic schemas for deterministic handoffs and state validation.',
      'Built fault-tolerant async execution and reviewer-driven iterative refinement with bounded revision loops.',
    ],
    codeBlueprint: `class AgentTask(BaseModel):
    task_id: str
    worker_role: Literal["researcher", "analyst", "reviewer"]
    payload: dict
    max_retries: int = 2

async def orchestrate(state: WorkflowState) -> WorkflowState:
    results = await asyncio.gather(
        *[run_worker(task, state) for task in state.pending_tasks],
        return_exceptions=True,
    )
    return await reviewer_gate(state.merge(results), max_revisions=3)`,
    impact:
      'Delivers parallel multi-agent throughput, predictable typed handoffs, and self-correcting quality assurance without runaway token loops.',
    tech: ['Python', 'AsyncIO', 'LLMs', 'Pydantic', 'Multi-Agent Systems'],
    githubUrl: 'https://github.com/mrdebug0?tab=repositories',
    liveUrl: '',
  },
  {
    id: 'ai-news',
    title: 'AI News Aggregator',
    subtitle: 'AI-Powered Research Automation Pipeline',
    role: 'Creator & Backend Engineer',
    status: 'Production Pipeline',
    date: 'Dec 2026',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-ai-news.jpg`,
    description:
      'An end-to-end automated AI research intelligence pipeline that harvests YouTube RSS feeds, transcripts, and OpenAI/Anthropic research blogs, ranks signal with Gemini + Pydantic, deduplicates in PostgreSQL, and emails curated HTML digests via Resend.',
    metrics: [
      { label: 'Sources', value: 'YouTube + Blogs' },
      { label: 'Ranking', value: 'Gemini Structured' },
      { label: 'Storage', value: 'Postgres + Resend' },
    ],
    problem:
      'Breakthrough AI papers, engineering blogs (OpenAI, Anthropic), and deep-dive video briefings drop daily across disconnected platforms—making manual tracking noisy, repetitive, and easy to miss.',
    solution:
      'Built a scheduled Python automation pipeline that polls YouTube RSS feeds and official AI research blogs, extracts full video transcripts, persists & deduplicates entries in PostgreSQL via SQLAlchemy, uses the Gemini API with Pydantic schemas to score and summarize insights, and dispatches clean HTML briefings via Resend.',
    deepDive:
      'The pipeline separates ingestion, deduplication, LLM curation, and delivery into clean idempotent stages. Raw feed items and extracted YouTube transcripts are normalized and checked against PostgreSQL using unique content hashes/URLs so previously processed items never waste LLM tokens. New items are passed in structured batches to Gemini, which assigns relevance scores, topic tags, and concise bulleted takeaways validated through Pydantic models before rendering a responsive HTML digest through Resend.',
    architecture: [
      {
        step: '01. Multi-Source Ingest',
        component: 'Feed & Transcript Scraper',
        techTag: 'YouTube RSS + Blogs',
        detail: 'Collects latest entries from OpenAI, Anthropic blogs, and AI YouTube channels with transcript extraction.',
      },
      {
        step: '02. Persistent Deduplication',
        component: 'Relational Store',
        techTag: 'PostgreSQL + SQLAlchemy',
        detail: 'Stores normalized article/video records and filters out duplicates before inference.',
      },
      {
        step: '03. Gemini Analysis & Rank',
        component: 'Structured Curator',
        techTag: 'Gemini API + Pydantic',
        detail: 'Scores relevance, extracts key engineering takeaways, and enforces strict JSON output schemas.',
      },
      {
        step: '04. Automated Delivery',
        component: 'Digest Dispatcher',
        techTag: 'Resend HTML Email',
        detail: 'Compiles top-ranked updates into a clean editorial HTML newsletter and delivers it automatically.',
      },
    ],
    challenges: [
      {
        title: 'Noisy Video Metadata vs. Actual Technical Depth',
        fix: 'Added automatic YouTube transcript extraction so Gemini evaluates the full spoken technical content rather than clickbait titles.',
      },
      {
        title: 'Duplicate Cross-Posts & Repeated LLM Costs',
        fix: 'Backed ingestion with PostgreSQL + SQLAlchemy uniqueness constraints so only unseen research items enter the Gemini ranking stage.',
      },
    ],
    highlights: [
      'Built an automated AI news pipeline integrating YouTube RSS feeds, OpenAI and Anthropic research blogs, and transcript extraction.',
      'Integrated Gemini API with Pydantic for structured content analysis, summarization, and relevance ranking.',
      'Used PostgreSQL + SQLAlchemy for persistent storage/deduplication and Resend for automated HTML newsletter delivery.',
    ],
    codeBlueprint: `class RankedUpdate(BaseModel):
    title: str
    source: Literal["OpenAI", "Anthropic", "YouTube"]
    relevance_score: int = Field(ge=1, le=10)
    key_takeaways: list[str]

# Deduplicate in Postgres -> Rank with Gemini -> Send HTML via Resend
unseen = repo.filter_unseen(fetched_items)
digest = gemini_rank_batch(unseen, response_schema=list[RankedUpdate])
resend_client.send_digest(render_html(digest))`,
    impact:
      'Compresses hours of multi-platform AI research monitoring into a daily automated, deduplicated HTML intelligence briefing.',
    tech: ['Python', 'Gemini API', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'Resend'],
    githubUrl: 'https://github.com/mrdebug0?tab=repositories',
    liveUrl: '',
  },
  {
    id: 'leadgerx',
    title: 'LeadgerX',
    subtitle: 'AI-Powered Business Management & Digital Ledger Platform',
    role: 'Full-Stack & AI Developer',
    status: 'In Development',
    date: 'Jul 2026',
    category: 'Full-Stack',
    image: `${import.meta.env.BASE_URL}images/project-leadgerx.jpg`,
    description:
      'An AI-powered business operations and digital Udhaar platform that scans paper bills and invoices, extracts product names, quantities, and line totals automatically, and updates inventory, customer credit ledgers, and financial analytics in real time.',
    metrics: [
      { label: 'Automation', value: 'Bill & Invoice Scan' },
      { label: 'Ledger', value: 'Auto Udhaar Sync' },
      { label: 'Infra', value: 'JWT + Docker + AWS' },
    ],
    problem:
      'Local merchants and small businesses rely on handwritten registers and paper bills—making manual stock updates, Udhaar (credit) reconciliation, and overdue payment tracking error-prone and time-consuming.',
    solution:
      'Built a unified React + Express + MongoDB platform paired with AI bill/invoice extraction. Scanning a bill automatically parses item names, quantities, and amounts to populate transaction logs, update stock levels, and reconcile customer Udhaar balances.',
    deepDive:
      'LeadgerX eliminates double-entry bookkeeping for small businesses. When an invoice image is uploaded, extracted line-items flow directly into transactional MongoDB updates across both the Inventory and Customer Ledger collections. JWT-protected REST APIs power responsive analytics dashboards showing daily cashflow, low-stock alerts, pending Udhaar balances, and payment status timelines—packaged for portability with Docker.',
    architecture: [
      {
        step: '01. Bill & Invoice Scan',
        component: 'Document Extractor',
        techTag: 'AI Extraction',
        detail: 'Captures uploaded bills/invoices and extracts product names, quantities, unit prices, and totals.',
      },
      {
        step: '02. Inventory & Tx Sync',
        component: 'REST API Engine',
        techTag: 'Node.js + Express',
        detail: 'Validates extracted records and atomically updates stock counts and transaction histories.',
      },
      {
        step: '03. Udhaar & Ledger Core',
        component: 'Persistence Layer',
        techTag: 'MongoDB + JWT',
        detail: 'Manages customer profiles, automated credit/debit Udhaar balances, and payment status tracking.',
      },
      {
        step: '04. Analytics Dashboard',
        component: 'Responsive UI',
        techTag: 'React + Tailwind + Docker',
        detail: 'Surfaces actionable revenue summaries, pending dues, and containerized deployment readiness.',
      },
    ],
    challenges: [
      {
        title: 'Keeping Inventory & Customer Credit Consistent',
        fix: 'Structured backend service handlers so every confirmed invoice update reconciles stock levels and customer Udhaar ledgers together.',
      },
      {
        title: 'Fast Mobile-First Entry for Shop Owners',
        fix: 'Designed responsive Tailwind dashboards and automated bill-field prefilling so merchants only verify rather than type.',
      },
    ],
    highlights: [
      'Developing an AI-powered bill and invoice scanner that extracts product names, quantities, and amounts to auto-populate transaction and inventory records.',
      'Implementing customer ledger management, automated Udhaar tracking, payment status monitoring, and financial summaries.',
      'Built JWT-secured Express REST APIs, MongoDB schemas, and explored Docker containerization & AWS deployment.',
    ],
    codeBlueprint: `// Auto-reconcile scanned invoice -> Inventory + Customer Udhaar Ledger
POST /api/invoices/scan-commit
{
  "customerId": "cust_409",
  "paymentStatus": "udhaar_partial",
  "extractedItems": [
    { "product": "Basmati Rice 25kg", "qty": 4, "amount": 6400 }
  ],
  "paidAmount": 2400 // -> auto-credits ₹4,000 to customer Udhaar balance
}`,
    impact:
      'Turns messy paper billing into automated inventory updates, clean Udhaar tracking, and instant business visibility.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/mrdebug0?tab=repositories',
    liveUrl: '',
  },
  {
    id: 'pdbot',
    title: 'AI PDF Chatbot (PDBOT)',
    subtitle: 'Intelligent Document Question-Answering Application',
    role: 'AI & Backend Developer',
    status: 'Completed',
    date: 'Aug 2025',
    category: 'AI & ML',
    image: `${import.meta.env.BASE_URL}images/project-pdbot.jpg`,
    description:
      'An interactive PDF question-answering application built with Python and Flask that extracts multi-page PDF text via PyPDF2 and connects to OpenRouter LLMs so users can chat naturally with uploaded documents.',
    metrics: [
      { label: 'Backend', value: 'Python + Flask' },
      { label: 'Parser', value: 'PyPDF2 Pipeline' },
      { label: 'LLM Layer', value: 'OpenRouter API' },
    ],
    problem:
      'Finding exact answers buried inside dense academic papers, manuals, and PDF reports via Ctrl+F fails whenever questions require synthesis or paraphrased understanding.',
    solution:
      'Developed a Flask web service that ingests uploaded PDFs, extracts structured page text using PyPDF2, constructs grounded prompt contexts, and streams natural-language answers via the OpenRouter API.',
    deepDive:
      'PDBOT was built to make static documents conversational with minimal friction. The Flask backend handles secure file upload validation, page-by-page extraction with PyPDF2, text normalization to strip noisy whitespace/artifacts, and prompt assembly grounded strictly in the uploaded document text. Alongside the LLM API integration, the project served as a hands-on foundation for exploring deep learning workflows with TensorFlow and PyTorch.',
    architecture: [
      {
        step: '01. PDF Ingestion',
        component: 'Upload Handler',
        techTag: 'Flask REST',
        detail: 'Validates uploaded PDF files and prepares document sessions safely on the backend.',
      },
      {
        step: '02. Text Extraction',
        component: 'Document Parser',
        techTag: 'PyPDF2',
        detail: 'Extracts and cleans multi-page text content from raw PDF streams.',
      },
      {
        step: '03. Context Grounding',
        component: 'Prompt Builder',
        techTag: 'Python',
        detail: 'Packages extracted document segments with user questions for grounded reasoning.',
      },
      {
        step: '04. Conversational Q&A',
        component: 'LLM Gateway',
        techTag: 'OpenRouter API',
        detail: 'Generates accurate, natural-language responses anchored in the uploaded PDF.',
      },
    ],
    challenges: [
      {
        title: 'Noisy Formatting in Multi-Page PDFs',
        fix: 'Added Python text-cleaning and page-boundary normalization after PyPDF2 extraction so LLM prompts stay clean and readable.',
      },
      {
        title: 'Keeping Answers Grounded in the Document',
        fix: 'Structured system instructions to constrain responses to extracted PDF context and surface clear uncertainty when data is absent.',
      },
    ],
    highlights: [
      'Developed an AI-powered document question-answering application enabling users to upload PDF documents and receive contextual responses.',
      'Built a Flask backend for document processing, PDF text extraction via PyPDF2, and LLM-based response generation.',
      'Integrated OpenRouter APIs and explored deep learning fundamentals with TensorFlow and PyTorch.',
    ],
    codeBlueprint: `@app.post("/api/ask")
def ask_pdf():
    doc_text = extract_clean_pdf(request.files["document"])
    prompt = build_grounded_prompt(context=doc_text, question=request.form["q"])
    answer = openrouter_client.chat(prompt)
    return jsonify({"answer": answer, "pages_parsed": doc_text.page_count})`,
    impact:
      'Transforms static multi-page PDFs into fast, conversational study and research assistants.',
    tech: ['Python', 'Flask', 'OpenRouter API', 'PyPDF2', 'TensorFlow', 'PyTorch'],
    githubUrl: 'https://github.com/mrdebug0?tab=repositories',
    liveUrl: '',
  },
];
