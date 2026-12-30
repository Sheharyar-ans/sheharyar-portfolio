export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  problem: string;
  system: string;
  architecture: string;
  tech: string;
  outcome: string;
  role: string;
  projectType: 'Client Project' | 'Production Benchmark' | 'Prototype / R&D';
  tags: string[];
  githubUrl?: string;
}

export interface Service {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  secondaryTitle: string;
  secondaryTags: string[];
  hasWaveform?: boolean;
}

export interface FlowNode {
  step: string;
  name: string;
  desc: string;
}

export interface TechCategory {
  category: string;
  skills: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  role: string;
  company: string;
  location: string;
  desc: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  field?: string;
  description?: string;
}

export interface ResultDelivered {
  metric: string;
  title: string;
  description: string;
  category: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface Testimonial {
  quote: string;
  client: string;
  role: string;
  company: string;
  rating: number;
  source: 'Upwork Verified' | 'Fiverr Verified' | 'Agency Partner';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  name: 'Sheharyar Siraj',
  title: 'AI Product Engineer & Agentic Workflow Architect',
  secondaryTitle: 'AI Agent Developer | n8n, Voice AI, RAG, Vibe Coding, Power BI & WordPress',
  tagline: 'AI Product Engineer & Agentic Workflow Architect with 5+ years of experience. 1,200+ WordPress projects and 20 n8n automation projects delivered worldwide.',
  phone: '+92 313 2080033',
  phoneRaw: '923132080033',
  whatsappUrl: 'https://wa.me/923132080033?text=Hi%20Sheharyar,%20I%20would%20like%20to%20request%20a%20free%20demo.',
  email: 'sheharyar@sheharyarsiraj.com',
  formSubmitEmail: 'sherryansari870@gmail.com',
  emailUrl: 'mailto:sheharyar@sheharyarsiraj.com?subject=Free%20Demo%20Request%20-%20Sheharyar%20Siraj',
  linkedin: 'https://www.linkedin.com/in/sheharyar-siraj/',
  upwork: 'https://www.upwork.com/freelancers/sheharyarsiraj',
  fiverr: 'https://www.fiverr.com/sellers/mr_shehary/',
  portfolio: 'https://sheharyarsiraj.com',
  location: 'Karachi, Pakistan',
  locationDetails: 'Open to remote work worldwide and relocation to Dubai, UAE.',
  availability: 'Open to remote work worldwide and relocation to Dubai, UAE.'
};

export const METRICS = [
  { value: 5, suffix: '+', label: 'YEARS EXPERIENCE' },
  { value: 1200, suffix: '+', label: 'WORDPRESS PROJECTS' },
  { value: 20, suffix: '', label: 'N8N AUTOMATION PROJECTS' },
  { value: 40, suffix: '%', label: 'FASTER PAGE LOADS' },
];

export const REAL_RESULTS_DELIVERED: ResultDelivered[] = [
  {
    metric: '1,200+',
    title: 'WordPress Projects Delivered',
    description: 'Custom WordPress and WooCommerce builds, fixes, speed work, and plugin integrations completed across 5+ years.',
    category: 'WordPress'
  },
  {
    metric: '30% to 60%',
    title: 'Manual Workload Cut',
    description: 'Manual workload cut by 30 to 60 percent across client workflows built with n8n, Make.com, and Zapier.',
    category: 'Automation'
  },
  {
    metric: 'Up to 30%',
    title: 'Organic Traffic Growth',
    description: 'Up to 30% organic traffic growth and 40% faster page loads from clean code, caching, and Core Web Vitals fixes.',
    category: 'Performance'
  },
  {
    metric: '20',
    title: 'n8n Automation Projects',
    description: 'Production n8n workflows connecting web forms, CRMs, WhatsApp, email, and AI agents with error alerts.',
    category: 'n8n Workflows'
  }
];

export const MARQUEE_LOCATIONS = [
  'DUBAI, UAE', 'USA', 'UNITED KINGDOM', 'CANADA', 'AUSTRALIA', 'EUROPE'
];

export const PRIMARY_SERVICES: Service[] = [
  {
    num: '01',
    title: 'CUSTOM WORDPRESS & WOOCOMMERCE SYSTEMS',
    desc: 'Build reliable WordPress and WooCommerce infrastructure that connects content, commerce, APIs, automation, and business operations without bloated, slow page builders.',
    tags: [
      'Custom Themes',
      'Custom Plugins',
      'WooCommerce',
      'Elementor Pro',
      'Headless WordPress',
      'REST APIs',
      'PHP 8.2',
      'Figma to WordPress',
      'Performance Optimization',
    ],
    secondaryTitle: 'CORE CAPABILITIES',
    secondaryTags: ['PHP 8.2', 'MySQL', 'REST API', 'Custom Hooks', 'WooCommerce API', 'Speed Tuning'],
  },
  {
    num: '02',
    title: 'AI AGENTS & INTELLIGENT CUSTOMER SYSTEMS',
    desc: 'Build AI assistants that understand business knowledge, answer customer questions, qualify leads, and connect directly with business workflows.',
    tags: [
      'AI Chatbots',
      'RAG Knowledge Bases',
      'Lead Qualification',
      'AI Customer Support',
      'OpenAI Assistants',
      'Anthropic Claude',
      'Google Gemini',
      'Vector Search',
      'API Integrations',
    ],
    secondaryTitle: 'AI ENGINE',
    secondaryTags: ['GPT-4o', 'Claude 3.5', 'Gemini 1.5', 'Pinecone', 'Embeddings', 'Contextual Memory'],
  },
  {
    num: '03',
    title: 'AI VOICE AGENTS',
    desc: 'Build instant-response AI voice agents for automated phone calls and customer reception, qualifying inquiries and booking appointments directly into your calendar 24/7.',
    tags: [
      'Vapi Voice AI',
      'Retell AI',
      'ElevenLabs',
      'Twilio Telephony',
      'Deepgram STT',
      'Speech-to-Text',
      'Text-to-Speech',
      'Appointment Booking',
      'CRM Integration',
    ],
    secondaryTitle: 'TELEPHONY & VOICE STACK',
    secondaryTags: ['Vapi', 'ElevenLabs', 'Twilio SIP', 'Deepgram Nova', 'Whisper', 'Automated Calling'],
    hasWaveform: true,
  },
  {
    num: '04',
    title: 'AI AUTOMATION & WORKFLOW SYSTEMS',
    desc: 'Connect forms, websites, CRMs, AI agents, and business tools into automated workflows that eliminate repetitive manual work.',
    tags: [
      'n8n Workflows',
      'Make.com',
      'Zapier',
      'Webhooks',
      'REST APIs',
      'CRM Synchronization',
      'Lead Routing',
      'Instant Notifications',
      'Data Processing',
    ],
    secondaryTitle: 'WORKFLOW ENGINE',
    secondaryTags: ['n8n Self-Hosted', 'Make.com', 'HubSpot API', 'GoHighLevel', 'Slack Webhooks', 'Database ETL'],
  },
  {
    num: '05',
    title: 'DATA ANALYTICS & DATA SCIENCE SOLUTIONS',
    desc: 'Transform raw data into automated business intelligence with interactive executive dashboards, predictive machine learning models, and automated web data extraction.',
    tags: [
      'Power BI & SQL Reporting',
      'Advanced Excel & KPI Models',
      'SQL & PostgreSQL',
      'Python Data Science',
      'Pandas & Scikit-learn',
      'Customer Churn Prediction',
      'Sales Forecasting',
      'Automated Web Scrapers',
      'ScrapeGraphAI & ETL',
      'Executive Dashboards',
    ],
    secondaryTitle: 'ANALYTICS & BI ENGINE',
    secondaryTags: ['Power BI', 'Excel Dashboards', 'SQL', 'Python', 'ScrapeGraphAI', 'ETL Pipelines'],
  },
];

export const SAAS_CAPABILITY = {
  title: 'AI-POWERED WEB & SAAS DEVELOPMENT',
  subtitle: 'SECONDARY CAPABILITY',
  desc: 'For businesses that need more than a website, I build custom web applications, dashboards, portals, and MVPs using modern frontend technologies and AI-assisted development workflows internally to accelerate delivery.',
  technologies: [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'PHP 8.2',
    'REST APIs',
    'Authentication',
    'Stripe / Payments',
    'Database Integrations',
  ],
};

export const WHITE_LABEL_PARTNERSHIP = {
  headline: 'YOUR AGENCY SELLS. I BUILD.',
  description: 'I provide behind-the-scenes WordPress, WooCommerce, and AI automation development for digital, SEO, and marketing agencies that need reliable technical capacity without expanding internal overhead.',
  bullets: [
    'Custom WordPress Development',
    'WooCommerce Architecture',
    'Custom Plugin Development',
    'AI Automation Systems',
    'n8n & Make Workflows',
    'Bug Fixes & Code Remediation',
    'Speed & Performance Optimization',
    'Ongoing System Maintenance',
    'Emergency Technical Support',
    '100% White-Label Delivery',
  ],
  cta: 'DISCUSS A WHITE-LABEL PARTNERSHIP',
};

export const SYSTEM_FLOW_STEPS: FlowNode[] = [
  {
    step: '01',
    name: 'TRAFFIC',
    desc: 'Acquisition through search, paid ads, referrals, and clear landing pages.',
  },
  {
    step: '02',
    name: 'WEBSITE',
    desc: 'High-performance WordPress or WooCommerce foundation delivering instant authority and clarity.',
  },
  {
    step: '03',
    name: 'AI CHAT',
    desc: 'Contextual AI assistant trained on verified business knowledge to resolve customer questions instantly.',
  },
  {
    step: '04',
    name: 'LEAD QUALIFICATION',
    desc: 'Automated intent extraction and scoring to determine buyer readiness and deal requirements.',
  },
  {
    step: '05',
    name: 'VOICE AGENT',
    desc: 'Automated voice follow-up without manual intervention for high-intent inquiries requiring immediate call connection.',
  },
  {
    step: '06',
    name: 'CRM + WORKFLOWS',
    desc: 'n8n / Make workflows update HubSpot/GoHighLevel, sync calendars, and trigger team notifications.',
  },
  {
    step: '07',
    name: 'CONVERSION',
    desc: 'Qualified leads move smoothly toward closed sales with full conversation context preserved.',
  },
  {
    step: '08',
    name: 'CUSTOMER ONBOARDING',
    desc: 'Automated post-purchase intake, onboarding sequences, and client portal provisioning executed instantly upon checkout.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    category: 'WORDPRESS × N8N × VAPI VOICE AI',
    title: 'Automated Inbound Lead Qualification & Voice Callback System',
    problem: 'Slow manual follow-ups on inbound high-value inquiries caused substantial drop-offs before sales reps could make contact.',
    system: 'Built a connected setup linking WordPress inquiry forms via webhooks to an n8n workflow that triggers a Vapi voice call.',
    architecture: 'WordPress Form -> Webhook -> n8n Workflow -> Vapi Voice AI -> HubSpot CRM',
    tech: 'WordPress, n8n, Vapi Voice AI, OpenAI Assistants API, Webhooks, HubSpot API',
    outcome: 'Fast automated follow-up with conversation transcript and call audio logged to CRM.',
    role: 'Automation & Integration Developer',
    projectType: 'Client Project',
    tags: ['WordPress', 'n8n', 'Vapi', 'HubSpot'],
  },
  {
    id: 'cs-2',
    category: 'WOOCOMMERCE × VECTOR SEARCH × REST API',
    title: 'Conversational Product Discovery & Knowledge Support Engine',
    problem: 'A multi-category catalog created friction in product discovery and placed heavy repetitive load on customer support staff.',
    system: 'Engineered a custom WordPress plugin that indexes product attributes into a vector store and powers a contextual conversational assistant via WooCommerce REST endpoints.',
    architecture: 'WooCommerce Core → Custom PHP Plugin → Vector Search (Pinecone) → LLM API → Frontend Chat Widget',
    tech: 'WooCommerce, Custom PHP Plugin, OpenAI API, Pinecone Vector DB, REST API',
    outcome: 'Automated resolution of routine pre-sale product inquiries and instant catalog recommendations.',
    role: 'Full-Stack WordPress & AI Plugin Developer',
    projectType: 'Client Project',
    tags: ['WooCommerce', 'PHP 8.2', 'Vector Search', 'OpenAI'],
  },
  {
    id: 'cs-3',
    category: 'VAPI × ELEVENLABS × MAKE × CRM',
    title: 'Autonomous Real Estate Inbound Voice Assistant & Booking Agent',
    problem: 'International property inquiries across disparate timezones suffered delayed response times and lost viewing opportunities.',
    system: 'Designed a conversational voice agent using Vapi and ElevenLabs connected via Make.com to qualify buyer budgets and book viewing appointments directly into team calendars.',
    architecture: 'Inbound Phone Call → Vapi Voice Agent → ElevenLabs TTS → Make.com Webhook → Google Calendar & CRM',
    tech: 'Vapi Voice AI, ElevenLabs, Make.com, Webhooks, Google Calendar API, GoHighLevel',
    outcome: 'Near-real-time inbound call handling, automated qualification against criteria, and automated calendar scheduling.',
    role: 'Voice AI & Automation Developer',
    projectType: 'Client Project',
    tags: ['Vapi', 'ElevenLabs', 'Make.com', 'GoHighLevel'],
  },
  {
    id: 'cs-4',
    category: 'AI WORKFLOWS × WORDPRESS REST API',
    title: 'Structured Content Research & Draft Publishing Pipeline',
    problem: 'Manual research, drafting, formatting, and uploading structured educational articles was bottlenecking editorial throughput.',
    system: 'Built an automated pipeline that queries verified research data, generates structured drafts with metadata, and creates scheduled drafts in WordPress via REST API.',
    architecture: 'Research Ingestion → OpenAI GPT-4o API → Structured Validation → WordPress REST API → Scheduled Drafts',
    tech: 'Python, OpenAI GPT-4o API, RankMath SEO API, WordPress REST API, JSON Schema',
    outcome: 'Streamlined drafting and staging workflow with human-in-the-loop review prior to publication.',
    role: 'Automation & API Pipeline Developer',
    projectType: 'Production Benchmark',
    tags: ['WordPress REST API', 'GPT-4o', 'Python', 'SEO Schema'],
  },
  {
    id: 'cs-5',
    category: 'TECHNICAL SEO × SPEED OPTIMIZATION',
    title: 'Enterprise WordPress Core Performance & Structured Data Overhaul',
    problem: 'Bloated scripts, unoptimized database queries, and absent structured data caused poor mobile performance and diminished search discoverability.',
    system: 'Refactored template hierarchy, implemented edge caching via Cloudflare, removed render-blocking resources, and built comprehensive entity JSON-LD schemas.',
    architecture: 'WordPress Core → Clean PHP Templates → Cloudflare Edge Cache → Structured JSON-LD Graph',
    tech: 'WordPress Core, PHP 8.2, Cloudflare Edge, JSON-LD Schema, Vite Build Tools',
    outcome: '40% faster page loads and structured schema markup for clearer search indexing.',
    role: 'WordPress Performance Developer',
    projectType: 'Production Benchmark',
    tags: ['WordPress', 'Cloudflare Edge', 'JSON-LD', 'Core Web Vitals'],
  },
  {
    id: 'cs-6',
    category: 'CUSTOM PLUGINS × PHP × REST APIs',
    title: 'High-Volume WooCommerce ERP Bi-Directional Synchronization',
    problem: 'Manual inventory and order synchronization between WooCommerce and an external ERP resulted in stock discrepancies.',
    system: 'Developed a custom PHP plugin with background queue processing, webhook event listeners, and automated failure retry handling.',
    architecture: 'WooCommerce Order Action → Custom Plugin Queue → Webhook Dispatcher → External ERP API',
    tech: 'WordPress Core, PHP 8.2, MySQL, WooCommerce Action Scheduler, REST APIs, Webhooks',
    outcome: 'Reliable bi-directional order and inventory synchronization with automated error logging and zero data loss.',
    role: 'Custom Plugin & Backend Integration Developer',
    projectType: 'Client Project',
    tags: ['PHP 8.2', 'WooCommerce', 'REST API', 'MySQL'],
  },
  {
    id: 'cs-7',
    category: 'MACHINE LEARNING × PYTHON × STREAMLIT',
    title: 'Customer Churn Prediction & Retention Machine Learning Web App',
    problem: 'Subscription businesses experienced elevated churn rates because account management teams lacked real-time risk classification before customer cancellations occurred.',
    system: 'Engineered a supervised machine learning classification pipeline deployed live on Streamlit Cloud (dsaprojectjp.streamlit.app) that evaluates 15 multi-parametric customer features and delivers instant churn probability scores.',
    architecture: 'Raw Telemetry Features → Scikit-Learn Classification Pipeline → Streamlit Web Application (Cloud Hosted) → Real-Time Prediction Engine',
    tech: 'Python, Streamlit, Scikit-learn, Pandas, NumPy, Supervised ML, Cloud Deployment',
    outcome: 'Live cloud predictive application providing instant probability scores and parameter sensitivity insights for customer retention.',
    role: 'Data Scientist & Machine Learning Engineer',
    projectType: 'Production Benchmark',
    tags: ['Streamlit', 'Python', 'Scikit-Learn', 'Machine Learning'],
  },
  {
    id: 'cs-8',
    category: 'NLP × SPACY × TF-IDF / BERT MATCHING',
    title: 'Automated Intern Resume Filtering & Candidate-Job Matching Engine',
    problem: 'Manually screening dozens of intern resumes across multiple technical tracks created hiring bottlenecks, inconsistent criteria, and missed strong applicants due to skill wording variations.',
    system: 'Built an end-to-end Python NLP pipeline using spaCy PhraseMatcher and NLTK to extract canonical skills, merge overlapping experience date ranges, and rank 360 candidate-role pairs via hybrid TF-IDF, semantic embeddings (LSA/BERT), and explainable decision tiers.',
    architecture: 'PDF/DOCX/JSON Resumes → spaCy + NLTK Extractor → TF-IDF & Semantic Matcher → Explainable Shortlist & Evaluation Report',
    tech: 'Python, spaCy, NLTK, Scikit-Learn, TF-IDF, LSA / BERT, PyPDF, Pandas, Pytest',
    outcome: '100% Precision@5 and 99.7% NDCG@5 across 6 technical tracks while cutting estimated manual screening time by 95.7% (24.0 hrs to 1.0 hr).',
    role: 'NLP & Machine Learning Engineer (Internee.pk)',
    projectType: 'Production Benchmark',
    tags: ['spaCy', 'NLP', 'TF-IDF', 'Python'],
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-resume-screening',
  },
  {
    id: 'cs-9',
    category: 'META API × LINKEDIN API × DATA ANALYTICS',
    title: 'Cross-Platform Social Media Engagement & Content Strategy Pipeline',
    problem: 'Publishing identical content across Instagram, LinkedIn, and Facebook without channel-level telemetry obscured which formats, topics, and PKT posting windows actually drove reach and advocacy.',
    system: 'Built a modular Python analytics script connecting Meta Graph API v21.0 and LinkedIn REST API with PKT-normalized ETL, Kruskal-Wallis statistical checks, 6 Matplotlib/Seaborn charts, and a 90-day content strategy report.',
    architecture: 'Meta Graph & LinkedIn APIs → PKT ETL & KPI Engine → SciPy Statistical Validation → Automated Charts & Strategy Report',
    tech: 'Python, Meta Graph API v21.0, LinkedIn REST API, Pandas, SciPy, Matplotlib, Seaborn',
    outcome: 'Analyzed 384 posts (3.93M reach, 9.87% weighted ER), identifying 2x higher pillar performance and platform-specific PKT publishing windows (+10.5% to +19.2% ER lift).',
    role: 'Data Analyst & API Pipeline Engineer (Internee.pk)',
    projectType: 'Production Benchmark',
    tags: ['Meta API', 'LinkedIn API', 'Python', 'SciPy'],
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-social-media-analytics',
  },
  {
    id: 'cs-10',
    category: 'RANDOM FOREST × GRADIENT BOOSTING × LMS ML',
    title: 'LMS Learner Churn Prediction & Personalized Retention Engine',
    problem: 'EdTech platforms often detect learner disengagement only after drop-off has already happened, while generic reminder emails fail to address why individual interns fall behind.',
    system: 'Built an end-to-end Python ML pipeline analyzing 1,200 LMS activity logs (login frequency, inactivity gaps, completion, missed assignments, mentor touches), benchmarking Random Forest and Gradient Boosting with 5-fold CV and routing flagged learners to driver-specific personalized support.',
    architecture: 'LMS Activity Logs → Behavioral Feature Pipeline → Random Forest / Gradient Boosting → Risk Tiers & Personalized Support Playbook',
    tech: 'Python, Scikit-Learn, Random Forest, Gradient Boosting, Pandas, SciPy, Joblib, Pytest',
    outcome: '0.964 holdout ROC-AUC (90.4% recall) with severity-ranked personalized outreach projecting a 36.9% relative churn drop (39.2% to 24.7%).',
    role: 'Machine Learning & Retention Analytics Engineer (Internee.pk)',
    projectType: 'Production Benchmark',
    tags: ['Random Forest', 'Gradient Boosting', 'Churn ML', 'Python'],
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-lms-churn-prediction',
  },
  {
    id: 'cs-11',
    category: 'WEB SCRAPING × PRICING STRATEGY × MARKET BI',
    title: 'Competitor Pricing, Offerings & Market Intelligence Pipeline',
    problem: 'Mixed PKR/USD pricing structures, free tiers, and uneven service bundles across local and global EdTech competitors made it difficult to spot under-monetization or high-value Pro tier gaps.',
    system: 'Engineered a robots.txt-compliant BeautifulSoup4 and JSON-LD scraper benchmarking 8 virtual internship platforms across pricing tiers, 10 capabilities, ratings, and completion metrics, paired with a 3-tier Good-Better-Best cohort revenue simulator.',
    architecture: 'Competitor HTML / JSON-LD → BeautifulSoup4 Scraper → Currency & Feature Matrix → Value-for-Money & 3-Tier Pricing Simulator',
    tech: 'Python, BeautifulSoup4, Requests, JSON-LD, Pandas, Seaborn, Matplotlib, Pytest',
    outcome: 'Identified 80% capability coverage at 57% below local paid peer pricing and modeled a 3-tier ladder projecting +148.7% cohort ARPU lift (PKR 875 to PKR 2,176).',
    role: 'Market Intelligence & Pricing Analyst (Internee.pk)',
    projectType: 'Production Benchmark',
    tags: ['BeautifulSoup4', 'Pricing BI', 'Web Scraping', 'Python'],
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-competitor-pricing',
  },
  {
    id: 'cs-12',
    category: 'GA4 A/B TESTING × BAYESIAN CRO × UX ANALYTICS',
    title: 'Homepage UX A/B/n Testing & Statistical Readout Pipeline',
    problem: 'Redesigning a high-traffic homepage without rigorous randomization checks, multiple-testing corrections, or mobile speed guardrails risks shipping designs that hurt mobile conversion.',
    system: 'Built an end-to-end Python experimentation suite analyzing 24,000 28-day GA4 sessions across 3 homepage variants using pre-test power analysis, SRM Chi-Square checks, Bonferroni Z-tests, 40,000-draw Bayesian posteriors, and a 2,400 ms mobile load guardrail.',
    architecture: 'GA4 Session Telemetry → Power Plan & SRM Check → Frequentist + Bayesian Engine → Device Guardrails & Rollout Decision',
    tech: 'Python, SciPy, Pandas, NumPy, Bayesian Beta-Binomial, GA4 Telemetry, Seaborn, Pytest',
    outcome: 'Identified Variant B as winner (+53.7% relative conversion lift, -7.6 pts bounce drop, +1,621 projected apps/mo) while catching Variant C mobile latency failure (2,779 ms).',
    role: 'Product & Experimentation Analyst (Internee.pk)',
    projectType: 'Production Benchmark',
    tags: ['A/B Testing', 'Bayesian CRO', 'GA4', 'Python'],
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-homepage-ab-testing',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    category: 'AGENTIC AI & VIBE CODING',
    skills: [
      'Agentic AI Workflows & Tool Calling',
      'Full-Stack Vibe Coding (Cursor & LLMs)',
      'OpenAI (GPT-4o, Assistants API)',
      'Anthropic Claude & Google Gemini',
      'RAG Architecture & Vector DBs (Pinecone)',
      'Prompt Engineering & Structured Outputs',
    ],
  },
  {
    category: 'VOICE AI & RECEPTIONISTS',
    skills: [
      'Vapi AI Voice Agents (Inbound & Outbound)',
      'Retell AI Telephony',
      'ElevenLabs Voice Synthesis & Cloning',
      'Twilio SIP Trunking & Call Routing',
      'Deepgram Speech-to-Text (<300ms)',
      'Automated Appointment Booking',
    ],
  },
  {
    category: 'WORKFLOW AUTOMATION',
    skills: [
      'n8n (Self-Hosted Docker & Cloud)',
      'Make.com (Integromat)',
      'Zapier Automation Pipelines',
      'HubSpot & GoHighLevel CRM Sync',
      'Webhook Architecture & HMAC Security',
      'REST API Integration & Data Sync',
    ],
  },
  {
    category: 'WORDPRESS & ECOMMERCE',
    skills: [
      'Full-Stack WordPress (Custom Themes & Plugins)',
      'WooCommerce Scalable Stores & Gateways',
      'Elementor Pro Architecture & Custom Dynamic Tags',
      'Headless WordPress & REST Endpoints',
      'PHP 8.2+ Object-Oriented Development',
      'Figma-to-WordPress Pixel-Perfect Conversion',
    ],
  },
  {
    category: 'DATA, ANALYTICS & SECURITY',
    skills: [
      'Data Cleaning & Machine Learning (Python)',
      'Business Intelligence Dashboards & Analytics',
      'Technical SEO, GEO & JSON-LD Schemas',
      'Core Web Vitals Speed Optimization',
      'WordPress Malware Cleanup & Database Hardening',
      'AI Commercial Video Ads & Motion Graphics',
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Cisco Certified Network Professional (CCNP)',
    issuer: 'Cisco Systems',
  },
  {
    title: 'Networking Academy Learn-A-Thon 2022',
    issuer: 'Cisco Networking Academy',
  },
  {
    title: 'AI for App Building & Modern Development Workflows',
    issuer: 'Professional Certification',
  },
  {
    title: 'AI for Data Analysis & Automation',
    issuer: 'Professional Certification',
  },
  {
    title: 'AI for Content Creation',
    issuer: 'Professional Certification',
  },
  {
    title: 'Internet of Things (IoT) Systems Architecture (6-Month Short Course)',
    issuer: 'Sir Syed University of Engineering & Technology (SSUET)',
  },
  {
    title: 'Information Technology and Business World Certificate',
    issuer: 'Professional Certification',
  },
  {
    title: 'DigiSkills Professional Training Program Certificate',
    issuer: 'DigiSkills Training Program',
  },
  {
    title: 'Google Cloud Vertex AI Certified Specialist',
    issuer: 'Google Cloud',
  },
  {
    title: 'Anthropic AI Fluency & Prompt Engineering Certification',
    issuer: 'Anthropic',
  },
  {
    title: 'Cisco Certified CyberOps Associate',
    issuer: 'Cisco Systems',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Business and Information Technology (BBIT)',
    institution: 'Virtual University of Pakistan',
    year: 'Graduation: April 2025',
    field: 'Computer Software Engineering',
    description: 'Advanced curriculum covering computer software engineering, distributed systems, modern web development, database management systems, and business information workflows.',
  },
  {
    degree: '6-Month Short Course: Internet of Things (IoT)',
    institution: 'Sir Syed University of Engineering & Technology (SSUET)',
    year: 'April 2021 – October 2021',
    field: 'IoT Hardware, Telemetry & Network Architecture',
    description: 'Intensive engineering training in microcontrollers, sensor telemetry, edge data ingestion, network protocols, and automated cloud hardware integrations.',
  },
  {
    degree: 'Secondary School Certificate (Matriculation)',
    institution: 'Superior English School',
    year: 'April 2005 – May 2016',
    field: 'Science & Computer Studies',
    description: 'Foundational academic education in computer science, mathematics, physics, and analytical problem-solving.',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: 'March 2024 - Present',
    title: 'AI Product Engineer & Agentic Workflow Architect',
    company: 'Upwork',
    role: 'AI Agent Developer (n8n, Make.com) & WordPress Developer',
    location: 'Remote (Serving Global Clients: US, UK, UAE, EU)',
    desc: 'Delivering remote AI workflow automation and custom WordPress work for international business owners and agencies across eCommerce, real estate, healthcare, and B2B SaaS.',
    highlights: [
      'Built custom n8n, Make.com, and AI voice agent integrations that automate lead capture, CRM routing, and client onboarding',
      'Built 20+ responsive WordPress and WooCommerce websites using Elementor and custom PHP code',
      'Clear communication, tested handovers, and practical documentation on every project',
    ],
  },
  {
    year: 'January 2022 - Present',
    title: 'Custom WordPress, Elementor Pro & Speed Optimization Specialist',
    company: 'Fiverr',
    role: 'Custom WordPress, Elementor Pro & Speed Optimization Specialist',
    location: 'Remote (Global International Marketplace)',
    desc: 'Providing rapid-turnaround remote WordPress development, technical troubleshooting, malware recovery, and automation setups for global businesses and agency clients.',
    highlights: [
      'Delivered custom Figma-to-WordPress builds, WooCommerce stores, custom plugin tweaks, and REST API integrations',
      'Completed WordPress speed work (Core Web Vitals) and malware cleanup to secure and speed up client websites',
      'Repeat clients and long-term agency retainers built on clear delivery',
    ],
  },
  {
    year: 'April 2021 - Present',
    title: 'Senior AI Automation Engineer & Lead WordPress Developer',
    company: 'Independent Systems Practice (Sheharyar Siraj)',
    role: 'Senior AI Automation Engineer (n8n / Vapi) & Lead WordPress Developer',
    location: 'Karachi, Pakistan (Serving USA, UK, Dubai, Canada, Australia & Europe)',
    desc: 'Running an independent practice focused on Power BI dashboards, AI automation, and custom WordPress builds for global businesses and partner agencies.',
    highlights: [
      'AI Voice Agents and Chatbots: Built 24/7 AI receptionists and chat agents using OpenAI, Vapi, and ElevenLabs for customer support and lead qualification',
      'n8n and Make.com Automation: Built multi-step workflows across 20 n8n automation projects, with manual workload cut by 30 to 60 percent',
      'Custom WordPress and WooCommerce: Delivered 1,200+ WordPress projects including custom themes, plugins, Elementor builds, and WooCommerce stores',
      'Speed and Performance: Delivered 40% faster page loads and up to 30% organic traffic growth on optimized client sites',
      'Remote Collaboration: Worked with remote project managers, UI/UX designers, and QA teams across global timezones',
    ],
  },
  {
    year: 'January 2023 - October 2026',
    title: 'Senior Full-Stack WordPress Developer (Custom Themes & Plugins)',
    company: 'EndeOnline',
    role: 'Senior Full-Stack WordPress Developer',
    location: 'Netherlands (Remote)',
    desc: 'Bespoke WordPress solutions, custom theme architecture, complex malware cleanup, database optimization, and modern AI-to-WordPress workflows.',
    highlights: [
      'Full-Stack WordPress & Custom Theme Architecture: 5+ years of hands-on experience designing and developing bespoke WordPress solutions, turning Figma designs into pixel-perfect custom themes and plugins',
      'Complex Problem Solving & Malware Recovery: Specializing in critical debugging, fixing complex site errors, and cleaning/restoring hacked or compromised WordPress websites',
      'Performance Optimization: Advanced speed optimization expertise, significantly improving core web vitals, page load speeds, and database efficiency',
      'AI-to-WordPress Integration & Modern Workflows: Pioneering the integration of modern AI-generated designs and frontend layouts into robust, maintainable custom WordPress themes',
    ],
  },
  {
    year: 'January 2023 - April 2024',
    title: 'Lead WordPress Developer',
    company: 'UMW Media',
    role: 'Lead WordPress Developer',
    location: 'Karachi Division, Sindh, Pakistan',
    desc: 'Led WordPress development projects with a primary focus on custom design, performance optimization, responsive fidelity, and client satisfaction.',
    highlights: [
      'Delivered 50+ successful WordPress projects with custom theme and plugin integration',
      'Directed responsive design implementation, troubleshooting, and site speed optimization',
      'Collaborated directly with clients to translate business needs into functional, high-converting websites',
    ],
  },
  {
    year: 'February 2022 - January 2023',
    title: 'WordPress Developer & Frontend Developer',
    company: 'Digitizal',
    role: 'WordPress Developer & Frontend Developer',
    location: 'Karachi, Sindh, Pakistan',
    desc: 'Designed and developed custom WordPress websites, custom themes, and custom plugins for diverse international client projects.',
    highlights: [
      'Increased website traffic by 30% through on-page SEO optimization and structured content architecture',
      'Built custom plugins that improved user engagement by 20%',
      'Reduced website loading time by 40%, significantly improving overall user experience and mobile conversions',
      'Worked across HTML, CSS, JavaScript, and PHP for custom frontend and backend builds',
    ],
  },
  {
    year: 'March 2021 - January 2022',
    title: 'WordPress Developer',
    company: 'Sintech',
    role: 'WordPress Developer',
    location: 'Sindh, Pakistan',
    desc: 'Crafted dynamic, user-centric websites with a rigorous focus on page speed performance and responsive multi-device design.',
    highlights: [
      'Built custom WordPress themes and plugins tailored to unique client business requirements',
      'Optimized websites for speed and SEO, dramatically improving overall digital presence and search rankings',
      'Specialized in clean PHP, custom CSS animations, and cross-browser compatibility',
    ],
  },
  {
    year: '2024 - 2025',
    title: 'Business Coordinator & Digital Systems Optimizer',
    company: 'Meer Group',
    role: 'Enterprise Operations & Digital Automation',
    location: 'Dubai, United Arab Emirates',
    desc: 'Facilitated digital process optimization and workflow automation across cross-functional enterprise departments at a prominent UAE business group.',
    highlights: [
      'Delivered 20% Q1 business growth and 15% faster project delivery for UAE enterprise through automated process workflows',
      'Identified operational bottlenecks and implemented automated reporting dashboards',
      'Coordinated digital infrastructure delivery and inter-departmental systems integration',
    ],
  },
];

// Testimonials intentionally empty until real, permission-verified client quotes are supplied.
export const TESTIMONIALS: Testimonial[] = [];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does Sheharyar Siraj do?',
    answer: 'I am an AI Product Engineer & Agentic Workflow Architect based in Karachi, Pakistan. I build agentic workflows with n8n, Make.com, and Zapier, voice AI agents with Vapi and Twilio, RAG chatbots and custom MCP servers, complete AI products via vibe coding and Claude Code, Power BI, SQL, and Python dashboards, and WordPress and WooCommerce sites.',
  },
  {
    question: 'How much experience do you have?',
    answer: 'I have 5+ years of commercial experience with 1,200+ WordPress projects and 20 n8n automation projects delivered. Clients come from the US, UK, Dubai, Canada, Australia, and Europe.',
  },
  {
    question: 'Which tools do you work with?',
    answer: 'For data work I use Power BI, SQL, Excel, and Python. For automation and AI I use n8n, Make.com, Zapier, Vapi, Retell, OpenAI, Claude, and Gemini. For websites I use WordPress, WooCommerce, Elementor, PHP, React, and TypeScript.',
  },
  {
    question: 'How does the free demo work?',
    answer: 'You tell me what process, dashboard, or website you want built using the free demo form. I send back a working sample or short walkthrough showing how the solution runs on your real use case. You approve the build before paying for the full project.',
  },
  {
    question: 'Do you work white-label for agencies?',
    answer: 'Yes. I work behind the scenes for marketing agencies, web agencies, and SEO agencies under NDA. Your agency manages the client and I handle WordPress, WooCommerce, AI automation, and dashboard builds.',
  },
  {
    question: 'Where are you based and are you open to relocation?',
    answer: 'I am based in Karachi, Pakistan. I am open to remote work worldwide and relocation to Dubai, UAE.',
  },
];
