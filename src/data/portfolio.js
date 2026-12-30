// ─────────────────────────────────────────────────────────────
//  Portfolio content — single source of truth.
//  Source: Aniket_Yogesh_Gosavi_Resume (1).pdf + LinkedIn/GitHub.
//  TODO before deploying:
//   • Verify project links map to the right public repos.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aniket Yogesh Gosavi',
  firstName: 'Aniket',
  role: 'Software Engineer II — Java Backend · Agentic AI',
  rotatingRoles: [
    'Software Engineer II · Java Backend',
    'Agentic AI · LangGraph · RAG · MCP',
    'Spring Boot · Kafka · Kubernetes · AWS',
  ],
  tagline:
    'I build event-driven microservices and agentic AI systems — ' +
    'Java, Spring Boot, Kafka, LangGraph and Kubernetes.',
  location: 'Pune, India',
  email: 'aniket.ygosavi@gmail.com',
  phone: '+91 97662 28827',
  resumeUrl: '/resume.pdf',
  github: 'https://github.com/iamaniketg',
  linkedin: 'https://www.linkedin.com/in/aniketg06/',
  availability:
    'Open to backend / AI-engineering roles — immediate joining',
}

export const stats = [
  { value: 3, suffix: '+', label: 'Years of experience' },
  { value: 100, suffix: 'K+', label: 'Kafka messages / day' },
  { value: 30, suffix: '%', prefix: '−', label: 'API latency reduced' },
  { value: 40, suffix: '%', prefix: '−', label: 'DB load via Redis' },
  { value: 2, suffix: 'x', label: 'Throughput via multithreading' },
  { value: 8.2, suffix: ' CGPA', label: 'KBC NMU · B.E. 2021', decimals: 1 },
]

export const about = {
  paragraphs: [
    'Software Engineer II with 3+ years building backend systems — event-driven Java microservices on Spring Boot and Apache Kafka, and more recently agentic AI platforms on LangGraph, RAG and MCP for enterprise software-engineering workflows.',
    'I care about the unglamorous parts: observability with Micrometer, Prometheus, Grafana and OpenTelemetry, caching that actually reduces database load, and concurrency work that doubles throughput without adding machines.',
    'I build with AI, not just use it — currently developing a multi-agent platform with repository tools, reviewer feedback loops and human-in-the-loop approval for a banking-domain application.',
  ],
  currently: [
    'Agentic AI — LangChain, LangGraph, RAG, MCP',
    'Java 21 · virtual threads, records, sealed classes',
    'Apache Kafka — offsets, idempotency, DLQ',
    'Kubernetes (GKE) · AWS EC2 · Docker',
    'Spring Security · JWT · Redis · MySQL · MongoDB',
  ],
}

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'SQL', 'JavaScript'],
  },
  {
    category: 'Backend & Frameworks',
    items: ['Spring Boot', 'Spring Framework', 'Spring Security', 'Hibernate / JPA', 'REST APIs', 'Microservices'],
  },
  {
    category: 'Agentic AI & GenAI',
    items: ['LangChain', 'LangGraph', 'RAG', 'MCP', 'Multi-Agent Systems', 'LLM Orchestration', 'Prompt Engineering', 'Tool Calling', 'Agent Evaluation', 'Guardrails', 'Human-in-the-Loop'],
  },
  {
    category: 'Messaging, Data & Integration',
    items: ['Apache Kafka', 'Kafka Streams', 'Pub/Sub', 'Redis', 'MySQL', 'MongoDB', 'BigQuery', 'Bigtable', 'Apache Spark', 'Apache Camel', 'Google Dataflow', 'ETL Pipelines'],
  },
  {
    category: 'Cloud, DevOps & Observability',
    items: ['Docker', 'Kubernetes (GKE)', 'AWS EC2', 'GCS', 'Amazon S3', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'Micrometer', 'OpenTelemetry', 'OpenObserve', 'Kafka Lens'],
  },
  {
    category: 'System Design & Delivery',
    items: ['HLD / LLD', 'Multithreading', 'Concurrency', 'Event-Driven Architecture', 'Caching', 'Load Balancing', 'API Gateway', 'Rate Limiting', 'Circuit Breakers', 'Idempotency', 'CAP Theorem', 'JUnit', 'Git', 'Jira', 'Agile / Scrum', 'GitHub Copilot', 'Cursor'],
  },
]

export const experience = [
  {
    company: 'HashedIn Technologies Pvt Ltd',
    role: 'Software Engineer II',
    period: 'Mar 2026 — Present',
    location: 'India',
    current: true,
    summary:
      'Building an agentic AI platform for software-engineering workflows on a banking-domain application — Python, LangGraph, RAG, MCP.',
    bullets: [
      'Developing an agentic AI platform supporting code understanding, implementation assistance and automated review for a banking-domain application.',
      'Built a multi-agent LangGraph workflow that analyzes requirements, retrieves codebase context via RAG, and generates implementation suggestions and code changes.',
      'Integrated MCP-based repository tools so agents can inspect files, modify code and perform controlled development actions.',
      'Implemented a reviewer-driven feedback loop validating generated changes against coding standards, requirements and project conventions.',
      'Added human-in-the-loop approval checkpoints to keep developer control over code changes and sensitive workflows.',
      'Collaborating with senior engineers on agent reliability, evaluation criteria, prompt strategies and guardrails for enterprise development.',
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'RAG', 'MCP', 'Agentic AI', 'LLM Orchestration'],
  },
  {
    company: 'Instrim Labs LLP',
    role: 'Java Developer',
    period: 'Sep 2025 — Feb 2026',
    location: 'India',
    current: false,
    summary:
      'E-Commerce Platform — Java, Spring Boot, Apache Kafka, MongoDB/MySQL, Redis, Docker, Kubernetes.',
    bullets: [
      'Enhanced Spring Boot microservices with new business features and extended REST APIs — request validation, exception handling, downstream integration.',
      'Developed REST endpoints for order, payment, inventory and notification workflows via Kafka event flows, with focus on ordering, idempotency and failure handling.',
      'Reduced API response latency ~30% through query optimization and caching improvements; improved performance under concurrent workloads.',
      'Added metrics, logging and monitoring using Micrometer, Prometheus, Grafana and OpenObserve.',
      'Containerized and validated services with Docker and Kubernetes; wrote unit tests with JUnit; validated APIs with Postman and Swagger.',
    ],
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Kubernetes'],
  },
  {
    company: 'SoftNerve Technologies Pvt Ltd',
    role: 'Backend Developer',
    period: 'May 2023 — Aug 2025',
    location: 'India',
    current: false,
    summary:
      'HealthBuddy — Healthcare Management Platform. Java, Spring Boot, MongoDB, Redis, JWT, Kubernetes, Jenkins.',
    bullets: [
      'Developed backend services for doctor discovery, appointment booking and patient-management workflows.',
      'Implemented secure REST APIs using JWT-based authentication and Spring Security.',
      'Integrated Redis caching for frequently accessed data, improving performance and reducing database load.',
      'Deployed microservices on Kubernetes (GKE) and AWS EC2 using cloud-native practices.',
      'Automated build and deployment with Jenkins CI/CD; monitored with Prometheus and Grafana; validated APIs with Swagger and Postman.',
    ],
    tech: ['Java', 'Spring Boot', 'MongoDB', 'Redis', 'JWT', 'Kubernetes (GKE)', 'AWS EC2', 'Jenkins'],
  },
]

export const projects = [
  {
    name: 'Agentic AI Platform — Banking Domain',
    tagline: 'Multi-agent software-engineering assistant (work project)',
    description:
      'LangGraph multi-agent workflow with RAG codebase retrieval, MCP repository tools, automated review loops and human-in-the-loop approvals — at HashedIn Technologies.',
    tech: ['Python', 'LangGraph', 'RAG', 'MCP', 'LLM Orchestration'],
    metric: 'Multi-agent',
    link: 'https://github.com/iamaniketg',
    featured: true,
  },
  {
    name: 'E-Commerce Platform',
    tagline: 'Event-driven order · payment · inventory · notification (work project)',
    description:
      'Kafka-based event flows with ordering, idempotency and failure handling across Spring Boot microservices. ~30% API latency reduction via query optimization and caching.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Kubernetes'],
    metric: '−30% latency',
    link: 'https://github.com/iamaniketg/E-Commerce-App',
    featured: true,
  },
  {
    name: 'HealthBuddy — Healthcare Platform',
    tagline: 'Doctor discovery · appointments · patient management (work project)',
    description:
      'JWT-secured Spring Boot microservices with Redis caching, deployed on GKE and AWS EC2 with Jenkins CI/CD and Prometheus/Grafana monitoring — at SoftNerve.',
    tech: ['Spring Boot', 'JWT', 'Redis', 'MongoDB', 'GKE', 'AWS EC2', 'Jenkins'],
    metric: '−40% DB load',
    link: 'https://github.com/iamaniketg',
    featured: true,
  },
]

export const certifications = [
  { name: 'Claude Certified Architect Foundation (CCAF) — Anthropic', status: 'Earned · 2026' },
  { name: 'Agentic AI Engineering Programme', status: 'In progress' },
  { name: 'Confluent Certified Developer: Apache Kafka', status: 'Target — Q1 2027' },
  { name: 'AWS Certified Developer – Associate', status: 'Target — Q1 2027' },
]

export const education = {
  degree: 'Bachelor of Engineering — Computer Science & Engineering',
  school: 'KBC North Maharashtra University',
  year: '2021',
  cgpa: 'CGPA 8.20',
}

export const marqueeItems = [
  'Java 21', 'Spring Boot', 'Apache Kafka', 'Kafka Streams', 'LangGraph',
  'RAG', 'MCP', 'Agentic AI', 'Microservices', 'Redis', 'MySQL', 'MongoDB',
  'Kubernetes (GKE)', 'AWS', 'Docker', 'Jenkins', 'GitHub Actions',
  'Prometheus', 'Grafana', 'OpenTelemetry', 'Spring Security', 'JWT',
  'Event-Driven Architecture', 'System Design',
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
