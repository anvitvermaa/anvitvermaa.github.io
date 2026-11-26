// =========================================================================
// SITE CONTENT — verbatim from Anvit's resume.
// =========================================================================

export type Point = string | { lead: string; text: string };
export type Metric = { k: string; v: string };

export const profile = {
  name: 'Anvit Verma',
  greeting: 'Hi, my name is',
  nameDisplay: 'Anvit Verma.',
  role: 'Data & AI.',
  location: 'Mumbai, India',
  status: 'Open to research & full-time roles',
  email: 'anvitvermaa@gmail.com',
  resume: '/resume.pdf',
  photo: '/photo.png',
  bio: [
    'I enjoy building intelligent systems that solve real-world problems. My journey into technology started with a deep curiosity for computer science, which led me to pursue a Bachelor of Technology at Vellore Institute of Technology, Bhopal.',
    "Fast-forward to today, and I've had the privilege of working as a Databricks Intern at Jio Platforms Limited, where I built a churn prediction pipeline and a data reconciliation engine. I also served as an AI Intern at JPL and a Research Assistant on autonomous driving.",
    'My main focus these days is data engineering, ML pipelines, and LLM-based agentic systems. I thrive at the intersection of data and applied machine learning.',
  ],
};

export const stats: Metric[] = [
  { k: '5,900+', v: 'students enrolled · university Linux course' },
  { k: '34M+', v: 'vehicle records processed · Vahan data' },
  { k: '2×', v: 'internships @ Jio Platforms' },
  { k: '0.90', v: 'ROC-AUC · churn prediction model' },
  { k: '500+', v: 'documents in a production RAG pipeline' },
  { k: '2,300+', v: 'tables validated daily · reconciliation engine' },
];

export const socials = [
  { name: 'GitHub', handle: '@anvitvermaa', url: 'https://github.com/anvitvermaa' },
  { name: 'LinkedIn', handle: 'in/anvit-verma', url: 'https://linkedin.com/in/anvit-verma' },
  { name: 'Email', handle: 'anvitvermaa@gmail.com', url: 'mailto:anvitvermaa@gmail.com' },
  { name: 'Patreon', handle: 'anvitvermaa_labs', url: 'https://www.patreon.com/c/anvitvermaa_labs' },
];

export const nav = [
  { label: 'About', href: '#hero', idx: '01' },
  { label: 'Experience', href: '#experience', idx: '02' },
  { label: 'Publications', href: '#publications', idx: '03' },
  { label: 'Work', href: '#work', idx: '04' },
  { label: 'Education', href: '#education', idx: '05' },
  { label: 'Skills', href: '#skills', idx: '06' },
  { label: 'Contact', href: '#contact', idx: '07' },
];

export type Job = {
  company: string;
  location: string;
  title: string;
  range: string;
  url?: string;
  points: Point[];
};

export const experience: Job[] = [
  {
    company: 'Jio Platforms Limited (JPL)',
    location: 'Navi Mumbai, IN',
    title: 'Databricks Intern',
    range: 'Jun 2026 - Present',
    url: 'https://www.jio.com',
    points: [
      'Building a churn prediction pipeline on Databricks — cleaned <strong>2.07M raw records</strong> down to <strong>1.17M eligible users</strong>, compared <strong>6+ churn-labeling methods</strong> with statistical tests, built <strong>19 trend features</strong>, and selected the final <strong>49</strong> via a 4-stage funnel.',
      'Benchmarking Lasso, Decision Tree, Random Forest, LightGBM, and XGBoost models with separate feature and label time windows to prevent leakage; currently at <strong>0.90 ROC-AUC</strong> and capturing <strong>65% of churners in the top 10%</strong> of users by risk score.',
      'Built a PySpark/Spark SQL reconciliation engine validating <strong>2,300+ tables</strong> across 14 business domains daily during a migration from SAP HANA and Oracle to Databricks, flagging missing or out-of-sync tables.',
      'Created an AI/BI dashboard tracking <strong>1,100+ jobs</strong> and <strong>760K+ monthly runs</strong>; used Quartz cron parsing and SQL date-spine analysis to surface an <strong>8.2% schedule deviation</strong> hidden behind a 99.9% on-time metric.',
    ],
  },
  {
    company: 'VITyarthi (Official University E-Learning Portal)',
    location: 'Bhopal, IN',
    title: 'Technical Assistant Intern',
    range: 'Sep 2025 - Jan 2026',
    url: 'https://www.vityarthi.com/detail/open-source-software-85',
    points: [
      '<strong>Single-handedly</strong> built the <strong>university-wide</strong> CSE0002 Linux System Administration course on VIT\'s official e-learning portal, writing every lecture and recording every coding walkthrough — grown to <strong>5,900+ enrollments</strong>.',
      'Wrote <strong>90+ Bash scripts</strong> replicating real-world system administration workflows, providing the core hands-on demonstrations for the course.',
      'Earned a <strong>4.7/5 rating from 741 reviews</strong>, making it the <strong>highest-rated course</strong> on the portal.',
    ],
  },
  {
    company: 'Jio Platforms Limited (JPL)',
    location: 'Navi Mumbai, IN',
    title: 'AI Intern',
    range: 'May 2025 - Jun 2025',
    url: 'https://www.jio.com',
    points: [
      'Prototyped Telecom Optimizer, a <strong>LangGraph</strong> multi-agent network support assistant powered by <strong>Llama 3</strong> that diagnoses network issues reported by customers, checks expected restoration time, and replies in natural language.',
      'Added context-aware RAG over <strong>500+ internal documents</strong>, storing chunked embeddings in <strong>Chroma</strong> and running <strong>Llama 3</strong> via <strong>Ollama</strong> with conversation memory; integrated <strong>LangChain Text-to-SQL</strong> to query outage and restoration data in <strong>MySQL</strong>.',
    ],
  },
  {
    company: 'Vellore Institute of Technology',
    location: 'Bhopal, IN',
    title: 'Research Assistant',
    range: 'Nov 2024 - Apr 2025',
    url: 'https://vitbhopal.ac.in',
    points: [
      'Co-authored a <strong>published research paper</strong> reviewing <strong>35 peer-reviewed papers</strong> on the evolution of neural networks in autonomous driving and advanced driver-assistance systems (ADAS).',
      'Contributed to a faculty-led study on Amazon deforestation in Rondônia, Brazil, comparing 30m Landsat with 10m Sentinel-2 satellite imagery, where narrow logging roads invisible at Landsat\'s resolution become detectable.',
    ],
  },
];

export const publications = [
  {
    journal: 'Airo International Research Journal',
    meta: 'ISSN 2320-3714',
    title: 'Perception Challenges in Autonomous Vehicles',
    authors: 'Ishaan Shrivastava, Anvit Verma',
    year: '2025',
    volume: 'Vol 1 - Issue 3',
    url: 'https://www.airo.co.in/view-publication/2356',
    points: [
      'Reviewed 35 peer-reviewed papers on the evolution of neural networks in autonomous driving and ADAS systems.',
      'Covered sensor fusion, object detection, and localization challenges, as well as depth estimation, dynamic object tracking, and semantic segmentation.',
      'Addressed ethical implications and privacy concerns related to data collection, and outlined a technical roadmap for handling adverse environmental conditions.',
    ],
  },
];

export type Work = {
  no: string;
  year: string;
  title: string;
  kind: string;
  blurb: string;
  tech: string[];
  github?: string | null;
  external?: string | null;
  cover?: string | null;
  art?: 'sdid' | 'graph' | null;
  meta?: Metric[] | null;
  intro?: Point | null;
  paragraph?: string | null;
  bullets?: Point[] | null;
};

export const works: Work[] = [
  {
    no: '01',
    year: '2025',
    title: 'Network Intrusion Detection & Attack Forecasting',
    kind: 'Data Engineering · ML',
    blurb: "A real-time system that flags network anomalies, classifies the attack type, and forecasts the attacker's next step using Kafka and XGBoost.",
    tech: ['Python', 'Apache Kafka', 'Docker', 'scikit-learn', 'XGBoost'],
    github: 'https://github.com/anvitvermaa/Network-Intrusion-Forecasting',
    external: null,
    cover: null,
    art: 'graph',
    meta: [
      { k: 'Throughput', v: '39K messages/s via Kafka' },
      { k: 'Audit', v: '11 published papers reviewed' },
      { k: 'Tool', v: '7-point benchmark audit' },
    ],
    bullets: [
      "Streamed network traffic through <strong>Kafka at 39K messages/s</strong> into a real-time system that flags anomalies, classifies the attack, and forecasts the attacker's next step — labeling unfamiliar attacks as unknown instead of forcing a guess.",
      'Audited <strong>11 published papers</strong> claiming 90–99% accuracy at forecasting next steps and found their benchmark is fully scripted: only 11 of 22,968 steps are real stage changes, so <strong>a one-line rule matches their models</strong>.',
      "Built a 7-point audit tool that detects hidden per-class failures, false alerts per hour, and data leakage; applied it to the project's own detector and documented its <strong>near-random performance</strong> on an independent network.",
    ],
  },
  {
    no: '02',
    year: '2025',
    title: 'Causal Evaluation of Maharashtra EV Policy',
    kind: 'Causal Inference · Data Engineering',
    blurb: "A causal study of Maharashtra's 2025 EV policy across 34M+ vehicle registrations from 16 Indian states.",
    tech: ['Python', 'pandas', 'Polars', 'statsmodels', 'Causal Inference'],
    github: 'https://github.com/anvitvermaa/Causal-Evaluation-of-EV',
    external: null,
    cover: null,
    art: 'sdid',
    meta: [
      { k: 'Panel', v: 'N=16 states · 80 CSV files' },
      { k: 'Scale', v: '34M+ registrations' },
      { k: 'Estimator', v: 'Synthetic DiD' },
    ],
    intro: { lead: 'Project Context:', text: "A causal evaluation of the Maharashtra EV Subsidy Policy 2025 across a panel of top vehicle-registering Indian states, processing 34M+ government records." },
    bullets: [
      { lead: 'Data Processing:', text: 'Processed <strong>34M+ vehicle registration records</strong> from 80 government CSV files across 16 Indian states through a multi-stage Python cleaning pipeline, catching hybrids misclassified as EVs.' },
      { lead: 'Causal Analysis:', text: "Applied <strong>Synthetic Difference-in-Differences</strong> to compare Maharashtra's EV adoption against a counterfactual baseline built from other states, finding <strong>no measurable short-run effect</strong> of +0.035 pp." },
      { lead: 'Validation:', text: 'Validated with 2 model variations and a national event study, ruling out border spillovers and FAME-II demand shifts.' },
    ],
  },
  {
    no: '03',
    year: '2024',
    title: 'GitHub Repo Analyst AI',
    kind: 'Agentic AI · RAG',
    blurb: 'Autonomous LangGraph agents that analyze any codebase and run security audits inside a Windows XP desktop.',
    tech: ['LangGraph', 'LLaMA 3', 'ChromaDB', 'React (Vite)', 'Framer Motion'],
    github: 'https://github.com/anvitvermaa/Repo_Analyst_AI',
    external: 'https://anvitvermaa.github.io/Repo_Analyst_AI/',
    cover: '/works/repo-analyst.png',
    meta: [
      { k: 'Agents', v: 'LLaMA 3 · LangGraph' },
      { k: 'Retrieval', v: 'ChromaDB RAG' },
      { k: 'Audit', v: '3-stage SAST & deps' },
    ],
    paragraph:
      'Built a <strong>LangGraph orchestration layer</strong> with <strong>LLaMA 3 agents</strong> and a <strong>ChromaDB RAG pipeline</strong>, enabling conversational codebase analysis, repository discovery, and automated README generation. Wrapped it in a React frontend with a Windows XP-themed desktop that runs <strong>three-stage security audits (SAST & dependencies)</strong> inside the OS simulation.',
  },
  {
    no: '04',
    year: '2024',
    title: 'Tastelytics',
    kind: 'Full-Stack · Serverless Cloud',
    blurb: 'A serverless music-analytics platform with a Windows 95 / Frutiger Aero interface and a virtual CD-burner playlist builder.',
    tech: ['React', 'Vite', 'Python', 'AWS CloudFront', 'Spotify API', 'GitHub Actions'],
    github: 'https://github.com/anvitvermaa/Tastelytics',
    external: null,
    cover: '/works/tastelytics.png',
    meta: [
      { k: 'Auth', v: 'Spotify PKCE OAuth 2.0' },
      { k: 'Delivery', v: 'Global low-latency · AWS CloudFront' },
      { k: 'Pipeline', v: 'GitHub Actions CI/CD' },
    ],
    bullets: [
      'Built a <strong>serverless music analytics platform</strong> on AWS CloudFront with a Python backend, with zero-downtime deployments via a <strong>GitHub Actions CI/CD</strong> pipeline.',
      "Used <strong>Spotify's PKCE OAuth 2.0 flow</strong> for secure, backend-less authentication and built interactive analytics showing top artists, tracks, and algorithmic recommendations across multiple time ranges.",
      'Designed a custom <strong>Windows 95 / Frutiger Aero</strong> UI with a virtual CD Burner playlist builder and retro pixel-art micro-interactions.',
    ],
  },
  {
    no: '05',
    year: '2025',
    title: 'Multi-Agent Telecom Optimizer',
    kind: 'Agentic AI · Orchestration',
    blurb: 'A LangGraph multi-agent network support assistant that diagnoses issues and replies in natural language using Llama 3 and RAG.',
    tech: ['LangGraph', 'LLaMA 3', 'ChromaDB', 'Ollama', 'LangChain'],
    github: 'https://github.com/anvitvermaa/Multi-Agent-Telecom-Optimizer',
    external: null,
    cover: null,
    art: 'graph',
    meta: [
      { k: 'Control', v: 'LangGraph multi-agent' },
      { k: 'Models', v: 'Llama 3 via Ollama' },
      { k: 'Retrieval', v: 'RAG over 500+ docs' },
    ],
    bullets: [
      { lead: 'Agent Architecture:', text: 'Built a <strong>LangGraph</strong> multi-agent network support assistant powered by <strong>Llama 3</strong> that diagnoses customer-reported network issues, checks expected restoration time, and replies in natural language.' },
      { lead: 'RAG & SQL:', text: 'Added context-aware RAG over <strong>500+ internal documents</strong> stored in <strong>Chroma</strong>, running Llama 3 via <strong>Ollama</strong> with conversation memory; integrated <strong>Text-to-SQL</strong> to query outage data in <strong>MySQL</strong>.' },
    ],
  },
];

export const education = {
  institution: 'Vellore Institute of Technology',
  location: 'Bhopal, India',
  degree: 'Bachelor of Technology in Computer Science Engineering',
  range: '2023 - 2027',
  url: 'https://vitbhopal.ac.in',
  courseworkLabel: 'Relevant Coursework:',
  coursework: 'Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Networks, Object Oriented Programming.',
};

export const skills = [
  { title: 'Languages', items: ['Python', 'SQL', 'Bash'] },
  { title: 'Data Engineering', items: ['PySpark', 'Spark SQL', 'Databricks', 'Delta Lake', 'Apache Kafka', 'pandas', 'Polars', 'NumPy', 'MLflow'] },
  { title: 'Machine Learning', items: ['scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'statsmodels', 'SciPy', 'Matplotlib'] },
  { title: 'LLMs & GenAI', items: ['LangGraph', 'LangChain', 'LangSmith', 'RAG', 'Text-to-SQL', 'Chroma', 'Ollama', 'Llama 3'] },
  { title: 'Cloud & Tools', items: ['AWS Lambda', 'DynamoDB', 'Docker', 'Git', 'Linux'] },
];

export const contact = {
  words: ['Get in Touch', 'Research?', 'Inquiries?', 'Collaboration?', 'Open-Source?', 'Projects?', 'Hiring?', 'Freelance?'],
  cta: 'SAY HI !',
  email: 'anvitvermaa@gmail.com',
};
