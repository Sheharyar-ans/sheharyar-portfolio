import { DASHBOARD_PROJECTS } from './dashboardPortfolioData';
import { WORDPRESS_PROJECTS } from './wordpressPortfolioData';

export type WorkCategorySlug =
  | 'saas-products'
  | 'ai-automation'
  | 'dashboards'
  | 'data-science'
  | 'websites';

export type BuildLabel =
  | 'Product Build'
  | 'Portfolio Build'
  | 'Internship Project'
  | 'Sample build'
  | 'Website Build';

export interface WorkFaq {
  question: string;
  answer: string;
}

export interface WorkCategory {
  slug: WorkCategorySlug;
  title: string;
  shortTitle: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  directAnswer: string;
  homepageSubtitle: string;
  viewAllLabel: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  secondaryServiceSlug: string;
  secondaryServiceLabel: string;
  keywords: string[];
  faqs: WorkFaq[];
}

export interface WorkItem {
  slug: string;
  category: WorkCategorySlug;
  title: string;
  shortTitle: string;
  badge: string;
  buildLabel: BuildLabel;
  image: string;
  imageAlt: string;
  shortDesc: string;
  tools: string[];
  featuredOrder?: number;
  publishPage: boolean;
  schemaType: 'SoftwareApplication' | 'CreativeWork';
  applicationCategory?: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  problem: string;
  solution: string;
  architectureSummary: string;
  nodeCount?: number;
  highlights: string[];
  deliverables: string[];
  outcomeNote: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  relatedToolSlug?: string;
  relatedToolLabel?: string;
  githubUrl?: string;
  faqs: WorkFaq[];
}

function cleanText(input: string): string {
  return input
    .replace(/\u2014/g, ', ')
    .replace(/—/g, ', ')
    .replace(/\s+,/g, ',')
    .replace(/\barchitect(?:ed|ing|ure|s)?\b/gi, (m) => {
      const lower = m.toLowerCase();
      if (lower === 'architected') return 'built';
      if (lower === 'architecting') return 'building';
      if (lower === 'architecture') return 'structure';
      return 'design';
    })
    .replace(/\bseamless(?:ly)?\b/gi, 'smooth')
    .replace(/\bleverage\b/gi, 'use')
    .replace(/\bsub-second\b/gi, 'fast')
    .replace(/\becosystem\b/gi, 'setup')
    .replace(/\bcutting-edge\b/gi, 'modern')
    .replace(/\brevolutionize\b/gi, 'improve')
    .replace(/\bVIP\b/g, 'custom');
}

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: 'saas-products',
    title: 'SaaS & AI Products',
    shortTitle: 'SaaS Products',
    eyebrow: 'PRODUCT BUILDS & BUSINESS APPS',
    h1: 'SaaS products, offline business apps and CRM systems',
    metaTitle: 'SaaS Products & Business App Portfolio | Sheharyar Siraj',
    metaDescription: 'Portfolio of offline bookkeeping software, niche CRMs, booking trackers, and SaaS starter kits built with clear problem and solution notes.',
    intro: 'Every app in this section started with a real operational bottleneck faced by small business owners, from unpaid invoices and messy client sheets to commission splits and booking leaks.',
    directAnswer: 'This collection shows self-built software products and practice portfolio builds created by Sheharyar Siraj using web technologies, IndexedDB offline storage, Excel, Google Sheets, and modern SaaS stacks. Each entry explains the problem, the workflow built to solve it, and how a custom version can be adapted for your team.',
    homepageSubtitle: 'Self-built business software, offline bookkeeping apps, niche CRMs, and SaaS starter kits solving real daily workflows.',
    viewAllLabel: 'View all SaaS products',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    secondaryServiceSlug: 'vibe-coding-engineering',
    secondaryServiceLabel: 'Vibe Coding Developer',
    keywords: ['AI product engineer', 'SaaS MVP developer', 'custom CRM build', 'business app portfolio', 'offline bookkeeping app'],
    faqs: [
      {
        question: 'Are these SaaS products real client builds or portfolio product builds?',
        answer: 'They are honestly labeled as Product Build items. I built them independently to solve practical small-business workflows and demonstrate end-to-end product engineering, data modeling, and UI design.'
      },
      {
        question: 'Can you customize any of these CRM or booking apps for my business?',
        answer: 'Yes. Any workflow shown here can be adapted into a custom web app, internal tool, or SaaS MVP tailored to your fields, permissions, branding, and integrations.'
      },
      {
        question: 'Do you build offline-first tools as well as cloud SaaS apps?',
        answer: 'Yes. Depending on your data privacy and budget needs, I build either offline-first browser apps with local backup or full cloud web apps with authentication, Stripe billing, and API integrations.'
      },
      {
        question: 'How do we start a custom product or MVP build?',
        answer: 'Request a free demo through /free-demo/. We map your core user flow, I show a working sample of the key screen or automation first, and you pay only after approving the direction.'
      }
    ]
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation & Agents',
    shortTitle: 'AI Automation',
    eyebrow: 'REAL N8N WORKFLOWS & VOICE AI',
    h1: 'n8n automation workflows, WhatsApp AI routers and voice agents',
    metaTitle: 'n8n Workflows & AI Automation Portfolio | Sheharyar Siraj',
    metaDescription: 'Real n8n workflow diagrams and voice AI receptionist builds covering WhatsApp support, AI lead scoring, WordPress publishing, and RAG indexing.',
    intro: 'Inspect actual n8n node topologies and AI receptionist blueprints built to remove repetitive inbox triage, lead follow-up, blog publishing, and document search tasks.',
    directAnswer: 'These portfolio builds use real n8n workflows exported directly from active test environments, sanitized to protect private keys and credentials. Each workflow pairs a concrete business problem with the exact node sequence that automates it.',
    homepageSubtitle: 'Real n8n workflow diagrams, WhatsApp AI support routing, lead scoring engines, RAG pipelines, and dental AI voice receptionists.',
    viewAllLabel: 'View all AI automations',
    relatedServiceSlug: 'workflow-automation-n8n',
    relatedServiceLabel: 'n8n Automation Expert',
    secondaryServiceSlug: 'ai-voice-agents',
    secondaryServiceLabel: 'AI Receptionist (Voice)',
    keywords: ['n8n workflow examples', 'WhatsApp AI automation', 'AI lead scoring n8n', 'RAG pipeline Pinecone', 'AI voice receptionist'],
    faqs: [
      {
        question: 'Are these real n8n workflow diagrams?',
        answer: 'Yes. Each diagram is generated directly from the real node list and connections of my n8n workflows, with credential IDs and private identifiers removed for security.'
      },
      {
        question: 'What tools do you connect inside n8n?',
        answer: 'I connect webhooks, OpenAI, Pinecone, Google Drive, Google Sheets, Gmail, Slack, Telegram, WordPress REST API, WhatsApp Business APIs, Vapi, Retell, Twilio, and custom HTTP endpoints.'
      },
      {
        question: 'How much manual work can workflow automation remove?',
        answer: 'Across client workflows delivered over 5+ years, automation cuts manual workload by 30 to 60 percent by removing copy-paste entry, slow lead responses, and manual status tracking.'
      },
      {
        question: 'Can you adapt one of these workflows for my agency or clinic?',
        answer: 'Yes. I can clone and customize the intake rules, AI prompts, escalation logic, and CRM logging for your specific business, then test it live in a free demo before full handover.'
      }
    ]
  },
  {
    slug: 'dashboards',
    title: 'Dashboards & Excel',
    shortTitle: 'Dashboards',
    eyebrow: 'POWER BI, SQL & EXCEL MODELS',
    h1: 'Power BI dashboards, Excel models and BI reporting builds',
    metaTitle: 'Power BI & Excel Dashboard Portfolio | Sheharyar Siraj',
    metaDescription: 'Browse Power BI executive dashboards, Excel financial KPI models, marketing BI trackers, and cloud migration governance reports.',
    intro: 'Clear executive reporting built in Power BI, Excel, SQL, and web telemetry tools so business owners stop chasing broken spreadsheets before every Monday meeting.',
    directAnswer: 'This category features real reporting dashboards and KPI models covering sales revenue, multi-channel marketing, web traffic telemetry, and cloud governance. Projects are honestly labeled by context, including internship and portfolio builds.',
    homepageSubtitle: 'Power BI executive dashboards, Excel financial KPI models, SQL reporting views, and marketing analytics trackers.',
    viewAllLabel: 'View all dashboards',
    relatedServiceSlug: 'data-analytics-power-bi',
    relatedServiceLabel: 'Power BI Dashboard Developer',
    secondaryServiceSlug: 'excel-automation-data-cleaning',
    secondaryServiceLabel: 'Excel Automation & Data Cleaning',
    keywords: ['Power BI dashboard examples', 'Excel KPI dashboard', 'SQL reporting portfolio', 'business intelligence dashboards', 'Excel automation'],
    faqs: [
      {
        question: 'When should a business upgrade from Excel to Power BI?',
        answer: 'Stay in Excel for smaller single-sheet models or manual planning. Move to Power BI when you combine multiple sources, need scheduled refreshes, or share live KPI filters with a team.'
      },
      {
        question: 'Do you also clean messy Excel and PDF files before building dashboards?',
        answer: 'Yes. Data cleaning, column normalization, duplicate removal, and PDF-to-Excel conversion are core parts of my Excel automation and Power BI setup.'
      },
      {
        question: 'Which BI and spreadsheet tools do you work with?',
        answer: 'I work with Power BI, DAX, Power Query, SQL, Microsoft Excel, Google Sheets, and Python for automated reporting and repeatable cleaning pipelines.'
      },
      {
        question: 'Can you show a sample dashboard with my sample CSV?',
        answer: 'Yes. Request a free demo and share a sanitized sample CSV or spreadsheet structure. I will walk through a working view before you commit.'
      }
    ]
  },
  {
    slug: 'data-science',
    title: 'Data Science & ML',
    shortTitle: 'Data Science',
    eyebrow: 'PYTHON, ML & EXPERIMENTATION',
    h1: 'Data science, churn prediction and experimentation projects',
    metaTitle: 'Data Science & Machine Learning Portfolio | Sheharyar Siraj',
    metaDescription: 'Python machine learning, customer churn prediction, GA4 A/B testing, NLP resume matching, and competitor pricing analysis projects.',
    intro: 'Applied Python analytics and machine learning notebooks built around concrete decisions like predicting churn, testing landing page variants, matching resumes, and benchmarking prices.',
    directAnswer: 'These projects demonstrate applied statistics, Scikit-learn modeling, NLP matching, Bayesian experimentation, and ethical web scraping using Python, Pandas, SciPy, and Streamlit. Internship builds are clearly credited to the virtual internship track.',
    homepageSubtitle: 'Python churn prediction models, GA4 Bayesian A/B tests, NLP resume matching, and market pricing intelligence pipelines.',
    viewAllLabel: 'View all data science projects',
    relatedServiceSlug: 'data-science',
    relatedServiceLabel: 'Data Science & ML Services',
    secondaryServiceSlug: 'data-analytics-power-bi',
    secondaryServiceLabel: 'Power BI Dashboard Developer',
    keywords: ['churn prediction Python', 'data science portfolio', 'A/B testing GA4 Python', 'NLP resume matching', 'competitor pricing scraping'],
    faqs: [
      {
        question: 'Are the machine learning models backed by validation checks?',
        answer: 'Yes. Pipelines include train/test splits, cross-validation, ROC-AUC and recall checks, and sample ratio mismatch checks for experimentation readouts.'
      },
      {
        question: 'What tools are used in these data science builds?',
        answer: 'Python, Pandas, NumPy, SciPy, Scikit-learn, BeautifulSoup4, Seaborn, Joblib, and Streamlit for interactive prediction apps.'
      },
      {
        question: 'Can you deploy a churn model or scoring script for a small business?',
        answer: 'Yes. Models can be packaged behind a simple Streamlit app, scheduled Python job, or API webhook linked to your CRM and n8n follow-up workflows.'
      },
      {
        question: 'Why are some projects labeled Internship Project?',
        answer: 'Several analytical projects were completed as part of the Internee.pk virtual internship track and are labeled honestly so recruiters and buyers always know the exact context.'
      }
    ]
  },
  {
    slug: 'websites',
    title: 'WordPress & WooCommerce',
    shortTitle: 'Websites',
    eyebrow: '1,200+ WORDPRESS PROJECTS DELIVERED',
    h1: 'WordPress websites, WooCommerce stores and sample builds',
    metaTitle: 'WordPress & WooCommerce Portfolio | Sheharyar Siraj',
    metaDescription: 'Browse WordPress business websites, clinics, property portals, law firms, and clearly labeled sample builds for US, UK, Dubai, Canada, and Australia.',
    intro: 'A visual showcase of service websites, clinics, law firms, trades, and specialty storefronts built for fast loading, clean mobile layouts, and direct lead conversion.',
    directAnswer: 'Across 5+ years and 1,200+ WordPress projects, Sheharyar Siraj has built business websites, Elementor layouts, and WooCommerce stores worldwide. Speculative redesign concepts in this gallery are clearly labeled as Sample build.',
    homepageSubtitle: 'Fast WordPress sites, booking portals, and WooCommerce showcases. Speculative redesign concepts are clearly labeled as Sample build.',
    viewAllLabel: 'View all websites',
    relatedServiceSlug: 'custom-wordpress-development',
    relatedServiceLabel: 'Custom WordPress Developer',
    secondaryServiceSlug: 'woocommerce-systems-architecture',
    secondaryServiceLabel: 'WooCommerce Developer',
    keywords: ['WordPress portfolio', 'WooCommerce developer', 'Elementor business websites', 'clinic website design', 'Dubai WordPress developer'],
    faqs: [
      {
        question: 'Why are some sites labeled Sample build?',
        answer: 'Speculative concept builds created to demonstrate industry layouts and local conversion flows are clearly marked Sample build. Demo concepts are never presented as paid client work.'
      },
      {
        question: 'Can you add AI chatbots or n8n lead routing to a WordPress site?',
        answer: 'Yes. Form submissions, WooCommerce orders, and booking requests can connect straight to n8n, WhatsApp replies, email alerts, or a RAG chatbot.'
      },
      {
        question: 'Do you handle Elementor, Figma to WordPress, and speed fixes?',
        answer: 'Yes. I build custom WordPress layouts from Figma designs, optimize bloated pages and databases, and configure mobile-first booking and contact funnels.'
      },
      {
        question: 'How do I request a website sample for my business?',
        answer: 'Send your current URL or business type through /free-demo/. I will share a practical walkthrough or homepage concept before you commit to the full project.'
      }
    ]
  }
];

const MANUAL_WORK_ITEMS: WorkItem[] = [
  // ================= SAAS & AI PRODUCTS (7 Product Builds) =================
  {
    slug: 'bookledger-2027-pro',
    category: 'saas-products',
    title: 'BookLedger 2027 Pro: Offline Bookkeeping & Invoice Software',
    shortTitle: 'BookLedger 2027 Pro',
    badge: 'OFFLINE WEB APP • BOOKKEEPING',
    buildLabel: 'Product Build',
    image: '/assets/images/work/bookledger-2027-pro.webp',
    imageAlt: 'BookLedger 2027 Pro offline bookkeeping and invoice dashboard preview on desktop and mobile',
    shortDesc: 'Offline-first bookkeeping, invoicing, expense tracking, and tax reserve dashboard designed for solo businesses and small agencies.',
    tools: ['HTML/CSS/JS', 'IndexedDB', 'Excel Sync', 'PDF Invoices', 'Multi-Currency'],
    featuredOrder: 1,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'BookLedger 2027 Pro Bookkeeping App | Sheharyar Siraj',
    metaDescription: 'Portfolio build: offline bookkeeping and invoicing software with cashflow charts, tax reserve estimates, PDF invoices, and Excel backup.',
    directAnswer: 'BookLedger 2027 Pro is a self-built offline bookkeeping and invoicing app created to help small businesses track income, expenses, unpaid invoices, and tax reserves without forcing monthly cloud subscriptions or exposing financial records on third-party servers.',
    problem: 'Freelancers and small service businesses often juggle scattered invoice PDFs, messy spreadsheets, and costly monthly accounting tools just to answer three basic questions: how much came in, what went out, and how much tax to set aside.',
    solution: 'I built an offline-first bookkeeping workspace powered by browser IndexedDB storage with local PC backup, CSV/Excel export, multi-currency support (USD, GBP, CAD, AUD), printable PDF invoices, and a live 2027 profit and cashflow dashboard.',
    architectureSummary: 'Single-page responsive dashboard storing records locally inside IndexedDB with structured JSON backup/restore, dual Starter and Pro workspace modes, automated profit margin calculations, and paired Excel ledger compatibility.',
    highlights: [
      'Real-time overview of gross income, total expenses, net profit, and estimated tax reserve',
      'Monthly cashflow trend and expense breakdown charts with goal tracking',
      'Unpaid invoice balance and recurring subscription overhead alerts',
      'Client directory with printable PDF invoices and quote logs',
      'Full offline browser vault with one-click JSON backup and CSV export',
      'Multi-currency toggle supporting USD, GBP, CAD, and AUD'
    ],
    deliverables: [
      'Responsive Desktop & Mobile Bookkeeping Web App',
      'Local IndexedDB Vault with Backup & Restore Flow',
      'Companion Structured Excel Ledger Template',
      'Multi-Currency Dashboard & PDF Invoice Generator'
    ],
    outcomeNote: 'Honest build note: Independent Product Build created to solve small-business bookkeeping pain points and demonstrate offline-first UI engineering, financial KPI modeling, and PDF reporting.',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    relatedToolSlug: 'wordpress-database-bloat-estimator',
    relatedToolLabel: 'Free Engineering Tools',
    faqs: [
      {
        question: 'Does BookLedger require a cloud account or server?',
        answer: 'No. All entries persist locally in the browser IndexedDB vault with manual backup and CSV export, keeping sensitive financial logs offline.'
      },
      {
        question: 'Can you turn a similar bookkeeping tool into a multi-user SaaS?',
        answer: 'Yes. I can connect the same frontend model to a cloud database, role-based logins, Stripe subscriptions, and automated invoice reminders.'
      },
      {
        question: 'Which currencies are supported in the layout?',
        answer: 'The dashboard includes structured formatting options for USD, GBP, CAD, and AUD out of the box.'
      }
    ]
  },
  {
    slug: 'clientpulse-2027-pro',
    category: 'saas-products',
    title: 'ClientPulse 2027 Pro: 10-Tab Client CRM & Pipeline System',
    shortTitle: 'ClientPulse 2027 Pro',
    badge: 'EXCEL • SHEETS • OFFLINE CRM',
    buildLabel: 'Product Build',
    image: '/assets/images/work/clientpulse-2027-pro.webp',
    imageAlt: 'ClientPulse 2027 Pro 10-tab client CRM weighted pipeline dashboard across laptop, tablet, and phone',
    shortDesc: 'Connected 10-tab CRM, weighted deal pipeline, client lifetime value tracker, overdue follow-up alerts, and PDF invoice workbook.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Offline Web App', 'WhatsApp Links', 'KPI Formulas'],
    featuredOrder: 2,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'ClientPulse 2027 Pro CRM System | Sheharyar Siraj',
    metaDescription: 'Portfolio build: 10-tab Excel, Google Sheets, and offline CRM tracking weighted pipelines, client LTV, overdue follow-ups, and PDF invoices.',
    directAnswer: 'ClientPulse 2027 Pro is a connected 10-tab client CRM and weighted pipeline system built for consultants, agencies, and service teams who outgrow sticky notes but do not want bloated enterprise CRM software.',
    problem: 'Small agencies lose warm deals when proposals sit inside email threads with no weighted pipeline view, no automatic follow-up reminders, and no clear breakdown of which lead source generates real cash.',
    solution: 'I designed a unified Excel, Google Sheets, and companion offline view linking client records, deal stages, weighted revenue values, overdue follow-up pings, printable invoices, and lead-source ROI charts inside one clean workbook.',
    architectureSummary: 'Ten normalized tabs linked by dynamic lookup and aggregation formulas covering Setup, Executive Dashboard, Client Directory and LTV, Weighted Pipeline Funnel, Invoice View, and Lead Source ROI.',
    highlights: [
      'Weighted deal pipeline separating open quotes from closed cash collected',
      'Client lifetime value (LTV) directory ranked by won revenue',
      'Overdue follow-up flags with ready-to-click WhatsApp outreach links',
      'Lead-source ROI visual breakdown to spot top-converting channels',
      'Printable client invoice sheet linked to deal rows',
      'Pre-populated sample workbook alongside a clean blank starter sheet'
    ],
    deliverables: [
      '10-Tab Connected Excel & Google Sheets CRM',
      'Weighted Revenue Pipeline & LTV Dashboard',
      'Printable Invoice Sheet & Follow-Up Alert Logic',
      'Mobile-Friendly Offline Companion Preview'
    ],
    outcomeNote: 'Honest build note: Independent Product Build demonstrating structured spreadsheet modeling, Excel automation, and CRM pipeline design.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Who is this CRM structure best suited for?',
        answer: 'Independent consultants, marketing agencies, freelancers, and small B2B teams tracking 10 to 300 active clients and proposals.'
      },
      {
        question: 'Can you connect a spreadsheet CRM like this to n8n or WhatsApp?',
        answer: 'Yes. Inbound website forms can append rows automatically via n8n, score leads, and trigger instant follow-up alerts on Slack or WhatsApp.'
      },
      {
        question: 'Does it work in both Excel and Google Sheets?',
        answer: 'Yes. The structure relies on clean cross-compatible formulas rather than fragile desktop-only macros.'
      }
    ]
  },
  {
    slug: 'cleanflow-2027-pro',
    category: 'saas-products',
    title: 'CleanFlow 2027 Pro: Cleaning Business & Airbnb Turnover CRM',
    shortTitle: 'CleanFlow 2027 Pro',
    badge: 'NICHE CRM • SCHEDULING • OPS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/cleanflow-2027-pro.webp',
    imageAlt: 'CleanFlow 2027 Pro cleaning business CRM, quote calculator, and Airbnb turnover tracker preview',
    shortDesc: 'Operations CRM built for residential cleaners and Airbnb turnover teams covering quotes, partial payments, schedules, and 1099 payout alerts.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Quote Calculator', 'WhatsApp Scripts', 'P&L Tracking'],
    featuredOrder: 3,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'CleanFlow 2027 Pro Cleaning CRM | Sheharyar Siraj',
    metaDescription: 'Portfolio build: cleaning business and Airbnb turnover CRM with quote pricing calculator, partial payment tracking, and 1099 contractor payout alerts.',
    directAnswer: 'CleanFlow 2027 Pro is a niche operations CRM designed for cleaning companies and short-term rental turnover teams to manage recurring schedules, room-based quotes, partial payments, and contractor payout thresholds in one place.',
    problem: 'Cleaning businesses routinely manage bookings across text messages, chase partial deposits manually, and miss contractor tax thresholds until year-end reconciliation turns painful.',
    solution: 'I created a 10-tab connected operational workbook combining a client directory, booking calendar, property-size quote estimator, Airbnb turnover log, partial balance ledger, and automatic 1099 payout alerts.',
    architectureSummary: 'Modular 10-tab Excel and Google Sheets system pairing live status calculations (Paid, Partial, Unpaid) with service-mix income charts and copy-ready WhatsApp quote templates.',
    highlights: [
      'Booking calendar and recurring schedule tracker for up to 150 active clients',
      'Dedicated Airbnb turnover log aligned to check-out and check-in windows',
      'Partial payment tracking highlighting exact unpaid balances per job',
      'Automated contractor payout total alerts for year-end 1099 review',
      'Instant pricing estimator based on bedroom, bathroom, and service type',
      'Income breakdown by recurring, deep clean, commercial, and turnover work'
    ],
    deliverables: [
      '10-Tab Cleaning Operations Workbook',
      'Quote Calculator & Airbnb Turnover Tracker',
      'Partial Payment & Contractor Payout Ledger',
      'Dashboard Overview & WhatsApp Quote Scripts'
    ],
    outcomeNote: 'Honest build note: Independent Product Build created to demonstrate vertical SaaS and spreadsheet operations engineering for local service businesses.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Can this workflow be upgraded into a live booking portal?',
        answer: 'Yes. I can convert the quote logic and calendar into a web app or WordPress booking flow connected to Stripe deposits and WhatsApp reminders.'
      },
      {
        question: 'Why track partial payments separately from full invoices?',
        answer: 'Many cleaning jobs collect a booking deposit before arrival and the remainder after completion, so partial ledger tracking prevents forgotten balances.'
      },
      {
        question: 'Can I customize the service types and pricing rates?',
        answer: 'Yes. Every rate, room multiplier, and payout rule lives in one clean setup table so owners can adjust pricing quickly.'
      }
    ]
  },
  {
    slug: 'auto-detailing-crm-pro',
    category: 'saas-products',
    title: 'Auto Detailing CRM & Vehicle Quote Pro',
    shortTitle: 'Auto Detailing CRM',
    badge: 'AUTO DETAILING • QUOTE MATRIX',
    buildLabel: 'Product Build',
    image: '/assets/images/work/auto-detailing-crm-pro.webp',
    imageAlt: 'Auto Detailing CRM and Quote Pro showing vehicle-size pricing matrix, job P&L, and 90-day wash recall tracker',
    shortDesc: 'Vehicle-size quote matrix, client and fleet log, chemical plus labor job P&L, ceramic coating upsells, and 90-day wash recall tracking.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Pricing Matrix', 'Job P&L', 'WhatsApp Templates'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'Auto Detailing CRM & Quote Matrix | Sheharyar Siraj',
    metaDescription: 'Portfolio build: auto detailing CRM with Sedan and SUV quote matrix, ceramic coating upsells, chemical and labor job P&L, and 90-day recall log.',
    directAnswer: 'Auto Detailing CRM & Quote Pro helps mobile detailers and detailing studios price jobs accurately by vehicle size, measure real chemical and labor profit per ticket, and trigger 90-day maintenance recalls.',
    problem: 'Detailers often underquote SUVs and neglected interiors, forget to count ceramic coating consumables, and fail to follow up with past customers for maintenance washes.',
    solution: 'I built a unified Excel and Google Sheets suite featuring a Sedan/SUV/Truck quote matrix, fleet CRM log, per-job chemical plus labor P&L calculator, 90-day recall schedule, and 8 WhatsApp quote scripts.',
    architectureSummary: 'Relational spreadsheet model connecting vehicle classes, package add-ons, consumable cost inputs, and customer last-visit dates to flag due repeat washes automatically.',
    highlights: [
      'Dynamic quote matrix scaled across Sedan, SUV, and XL vehicle tiers',
      'Ceramic coating and paint correction upsell tracking',
      'Job-level P&L factoring chemical consumption and technician labor',
      'Client and fleet service history with automatic 90-day wash recall dates',
      '8 ready-to-send WhatsApp quote, confirmation, and review scripts'
    ],
    deliverables: [
      'Vehicle-Size Quote Matrix & Package Builder',
      'Client & Fleet CRM History Sheet',
      'Chemical + Labor Profit Calculator',
      '90-Day Recall Dashboard & WhatsApp Script Kit'
    ],
    outcomeNote: 'Honest build note: Independent Product Build designed as a practical operations template for detailing studios and mobile car wash teams.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Can you automate the 90-day wash recall messages?',
        answer: 'Yes. Connecting this sheet to n8n and WhatsApp Business API sends automatic maintenance reminders without manual copy-paste.'
      },
      {
        question: 'Does it track repeat fleet accounts as well as individual cars?',
        answer: 'Yes. Clients and fleets share one structured directory with vehicle count, service dates, and lifetime spend.'
      },
      {
        question: 'Can it be built directly onto a detailing website?',
        answer: 'Yes. I can convert the quote matrix into an interactive WordPress or React estimator that captures leads right into your CRM.'
      }
    ]
  },
  {
    slug: 'home-bakery-profit-pro',
    category: 'saas-products',
    title: 'Home Bakery Profit & Recipe Costing Pro',
    shortTitle: 'Home Bakery Profit Pro',
    badge: 'RECIPE COSTING • ORDER LOG',
    buildLabel: 'Product Build',
    image: '/assets/images/work/home-bakery-profit-pro.webp',
    imageAlt: 'Home Bakery Profit and Recipe Pro showing ingredient cost calculator, cake pricing, and custom order deposit log',
    shortDesc: 'Ingredient-level recipe costing, packaging and labor markup, custom cake order deposit log, and bakery profit dashboard.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Cost Calculator', 'Margin P&L', 'Order Tracker'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'Home Bakery Recipe Costing & CRM | Sheharyar Siraj',
    metaDescription: 'Portfolio build: recipe costing calculator, packaging and labor markup sheet, custom cake order deposit tracker, and bakery profit P&L.',
    directAnswer: 'Home Bakery Profit & Recipe Costing Pro gives independent bakers exact ingredient, packaging, and prep-time costs per cake or box so every custom order stays profitable instead of guesswork.',
    problem: 'Home bakers frequently price cakes by matching competitors online while ignoring rising butter, chocolate, box, and labor costs, leading to busy weekends with razor-thin margins.',
    solution: 'I engineered a connected spreadsheet calculator where updating one ingredient bag price automatically recalculates every recipe cost, suggested retail markup, custom order deposit status, and monthly P&L.',
    architectureSummary: 'Unit-conversion ingredient master table linked to dynamic recipe bill-of-materials tabs, packaging add-ons, prep-hour labor multipliers, and a deposit-tracking order calendar.',
    highlights: [
      'Ingredient unit-cost calculator pulling bulk package prices into grams and ounces',
      'Cake, cupcake, and pastry pricing builder including box and board costs',
      'Custom order deposit log separating confirmed pickups from unpaid balances',
      'Prep-time tracking and gross margin P&L across order categories',
      '8 client inquiry, deposit reminder, and pickup WhatsApp scripts'
    ],
    deliverables: [
      'Ingredient Master & Automated Recipe Costing Tabs',
      'Custom Order Calendar & Deposit Ledger',
      'Bakery Margin & Monthly Profit Dashboard',
      'Client Communication Script Sheet'
    ],
    outcomeNote: 'Honest build note: Independent Product Build demonstrating automated unit costing and financial margin modeling for food micro-businesses.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'If supplier ingredient prices change, do recipes update automatically?',
        answer: 'Yes. Editing a single price in the ingredient master table updates every linked cake and cupcake recipe margin instantly.'
      },
      {
        question: 'Can this costing logic be turned into a custom web app?',
        answer: 'Yes. Food businesses and caterers can commission a custom web calculator with order forms and instant quote PDFs.'
      },
      {
        question: 'Does it account for boxes, ribbons, and baking time?',
        answer: 'Yes. Packaging materials and hourly prep labor are modeled directly alongside raw ingredients.'
      }
    ]
  },
  {
    slug: 'barbershop-booking-commission-toolkit',
    category: 'saas-products',
    title: 'Barbershop Booking, Commission & Cashbook Toolkit',
    shortTitle: 'Barbershop Cashbook OS',
    badge: 'SALON OPS • COMMISSIONS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/barbershop-toolkit.webp',
    imageAlt: 'Barbershop Booking and Commission OS preview showing appointment log, commission splits, chair rent P&L, and cashbook',
    shortDesc: 'Daily cashbook, barber commission splits, chair-rent vs salary P&L comparison, client retention CRM, and no-show reminder kit.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Commission Logic', 'Cashbook P&L', 'WhatsApp Reminders'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'Barbershop Booking & Commission System | Sheharyar Siraj',
    metaDescription: 'Portfolio build: barbershop booking log, automated barber commission splits, chair rent vs salary P&L, cashbook, and WhatsApp reminder templates.',
    directAnswer: 'The Barbershop Booking, Commission & Cashbook Toolkit helps multi-chair shops calculate barber payouts accurately, compare chair-rent vs commission profitability, and cut no-shows with reminder workflows.',
    problem: 'Barbershop owners waste every Sunday manually totaling handwritten cut tickets, reconciling tip vs service splits, and chasing missed appointments.',
    solution: 'I built a streamlined booking and daily cashbook system that computes barber commissions per service, models chair-rent versus salary payouts side by side, logs repeat clients, and organizes reminder messages.',
    architectureSummary: 'Daily service transaction log feeding automated per-barber payout tables, monthly chair-utilization P&L, client frequency CRM, and reminder message templates.',
    highlights: [
      'Appointment booking log organized by barber, service, and payment type',
      'Automated percentage commission splits and tip separation per staff member',
      'Chair-rent versus salary profitability model for shop owners',
      'Client retention tracker flagging overdue regulars and repeat no-shows',
      'Ready-to-use WhatsApp appointment confirmation and follow-up scripts'
    ],
    deliverables: [
      'Daily Booking & Multi-Barber Cashbook Sheet',
      'Automated Commission & Payout Summary',
      'Chair Rent vs Salary P&L Model',
      'Retention CRM & Reminder Template Kit'
    ],
    outcomeNote: 'Honest build note: Independent Product Build demonstrating multi-party commission logic and local service business reporting.',
    relatedServiceSlug: 'whatsapp-automation',
    relatedServiceLabel: 'WhatsApp Automation',
    faqs: [
      {
        question: 'Can this connect to a WhatsApp or AI voice receptionist for salons?',
        answer: 'Yes. I build WhatsApp booking flows and Vapi/Twilio voice receptionists that log salon appointments directly into a calendar or sheet.'
      },
      {
        question: 'Does it support mixed chair-rent and commission barbers in one shop?',
        answer: 'Yes. Each barber profile can be flagged independently as fixed chair rent or percentage commission.'
      },
      {
        question: 'Can I request a customized version for a larger salon chain?',
        answer: 'Yes. Request a free demo to explore a Power BI multi-branch dashboard or custom web booking portal.'
      }
    ]
  },
  {
    slug: 'local-service-saas-boilerplate',
    category: 'saas-products',
    title: 'Local Service SaaS Boilerplate: Booking, Payments & Portal',
    shortTitle: 'Local Service SaaS Kit',
    badge: 'NEXT.JS • STRIPE • CLIENT PORTAL',
    buildLabel: 'Product Build',
    image: '/assets/images/work/local-service-saas-boilerplate.webp',
    imageAlt: 'Local Service SaaS Boilerplate interface showing booking calendar, client list, and Stripe payment tracker',
    shortDesc: 'Full-stack starter kit for local service SaaS apps featuring booking calendar, client directory, REST APIs, webhooks, and Stripe-ready billing.',
    tools: ['Next.js', 'TypeScript', 'REST API', 'Webhooks', 'Stripe Ready'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'DeveloperApplication',
    metaTitle: 'Local Service SaaS Boilerplate | Sheharyar Siraj',
    metaDescription: 'Portfolio build: Next.js SaaS starter kit with booking calendar, client portal, payment tracking, REST API routes, and webhook handling.',
    directAnswer: 'The Local Service SaaS Boilerplate is a Next.js starter architecture containing the core building blocks every booking business needs: calendar scheduling, client management, invoice status tracking, REST APIs, and webhook-ready payment flows.',
    problem: 'Founders building software for cleaning, plumbing, landscaping, or clinic teams spend weeks rebuilding the same calendar views, invoice tables, client lists, and webhook handlers from scratch.',
    solution: 'I put together a modular starter kit organizing Booking Calendar, Client List, and Payments dashboard panels over clean TypeScript API patterns ready for Stripe checkout and n8n webhook automation.',
    architectureSummary: 'Component-driven Next.js application layout with separated data adapters, REST API route scaffolding, webhook verification hooks, and responsive dark-theme SaaS UI primitives.',
    highlights: [
      'Interactive booking calendar displaying daily slots and weekly volume cues',
      'Client list with live Confirmed, Paid, and Pending status badges',
      'Payments summary panel tracking collected totals and recent invoices',
      'Clean REST API and webhook layer ready for Stripe and n8n integration',
      'Reusable TypeScript UI structure for fast startup MVP delivery'
    ],
    deliverables: [
      'Next.js Booking, Client & Payments Dashboard Shell',
      'REST API & Webhook Integration Scaffolding',
      'Stripe-Ready Invoice Status Patterns',
      'Responsive Dark-Mode Component System'
    ],
    outcomeNote: 'Honest build note: Independent Product Build demonstrating full-stack SaaS MVP engineering using modern AI-assisted development workflows.',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    faqs: [
      {
        question: 'Can you use this architecture to launch a custom startup MVP?',
        answer: 'Yes. Starting from proven booking, client, and billing patterns cuts weeks off building a niche SaaS MVP for local service industries.'
      },
      {
        question: 'Does it connect cleanly with n8n or AI voice receptionists?',
        answer: 'Yes. Because it exposes standard REST endpoints and webhooks, Vapi voice agents, WhatsApp bots, and n8n flows can read availability and create bookings directly.'
      },
      {
        question: 'Do you also rescue and finish half-built vibe coded apps?',
        answer: 'Yes. I review, fix authentication or database bugs, clean up UI states, and ship vibe coded prototypes cleanly to production.'
      }
    ]
  },

  // ================= AI AUTOMATION & AGENTS (5 Real Builds) =================
  {
    slug: 'ai-voice-receptionist-dental-clinics',
    category: 'ai-automation',
    title: 'AI Voice Receptionist for Dental Clinics: Intake & Booking',
    shortTitle: 'Dental AI Receptionist',
    badge: 'VOICE AI • VAPI • DENTAL CLINICS',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/ai-voice-receptionist-dental-clinics.webp',
    imageAlt: 'AI Voice Receptionist for dental clinics showing new patient intake, calendar booking, and reminder calls',
    shortDesc: 'End-to-end voice receptionist system blueprint for dental clinics handling new patient intake, calendar booking, after-hours triage, and reminder calls.',
    tools: ['Vapi', 'Twilio', 'Retell AI', 'n8n', 'Calendar Sync', 'Call Prompts'],
    featuredOrder: 1,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'AI Voice Receptionist for Dental Clinics | Sheharyar Siraj',
    metaDescription: 'Portfolio build: dental AI voice receptionist handling new patient intake, appointment booking, FAQs, after-hours calls, and reminder workflows.',
    directAnswer: 'This AI voice receptionist system for dental clinics answers missed and after-hours calls, gathers new patient intake details, books cleaning or checkup slots on the calendar, and queues automated reminder calls.',
    problem: 'Dental front desks miss valuable calls while checking patients in, during lunch breaks, and after closing hours. Every missed call from a new patient often turns straight into a booking at the next clinic on Google Maps.',
    solution: 'I designed a structured voice agent flow combining conversational prompts, clinic FAQ guardrails, emergency escalation routing, calendar availability checks, and post-call webhook logging into n8n or CRM sheets.',
    architectureSummary: 'Inbound telephony call routed through Twilio/Vapi or Retell AI to a dental-specific system prompt with strict safety rules, tool calls for calendar lookup/booking, and webhook dispatch to log transcripts and trigger follow-up SMS or WhatsApp confirmations.',
    highlights: [
      'New patient intake script capturing name, phone, reason for visit, and preferred slot',
      'Direct booking flow for cleanings, checkups, consultations, and urgent pain triage',
      'Guardrails preventing the AI from giving medical diagnoses or wrong pricing',
      'Automated reminder call and confirmation follow-up logic to lower no-shows',
      'Instant escalation message to clinic staff for urgent dental emergencies',
      'Structured post-call summary pushed to CRM, Google Sheets, or Slack'
    ],
    deliverables: [
      'Dental Receptionist System Prompt & Branching Call Script',
      'Calendar Booking & Triage Function Schemas',
      'Emergency Escalation & After-Hours Handling Flow',
      'n8n Post-Call Logging & Reminder Blueprint'
    ],
    outcomeNote: 'Honest build note: Portfolio Build demonstrating real voice AI design for dental clinics. Final clinic deployment integrates your phone provider, booking calendar, and approved clinic FAQs.',
    relatedServiceSlug: 'ai-voice-agents',
    relatedServiceLabel: 'AI Receptionist (Voice)',
    relatedToolSlug: 'voice-agent-roi-calculator',
    relatedToolLabel: 'Voice Agent ROI Calculator',
    faqs: [
      {
        question: 'Can the AI receptionist handle emergency toothache calls safely?',
        answer: 'Yes. Escalation rules stop the AI from offering clinical advice, gather basic contact info, and transfer or alert front-desk staff immediately.'
      },
      {
        question: 'Which phone systems does it work with?',
        answer: 'It pairs cleanly with Twilio, Vapi, Retell AI, and existing clinic forwarding numbers so you do not have to replace your main advertised number.'
      },
      {
        question: 'Do you test the voice agent live before going live with patients?',
        answer: 'Yes. Every clinic receives a working demo call flow to test real questions, accents, and booking logic before any live patient calls route to it.'
      }
    ]
  },
  {
    slug: 'n8n-whatsapp-ai-support-router',
    category: 'ai-automation',
    title: '24/7 WhatsApp AI Customer Support Router (Real n8n Workflow)',
    shortTitle: 'WhatsApp AI Support Router',
    badge: 'N8N • WHATSAPP • OPENAI • SLACK',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/n8n-whatsapp-ai-support-router.webp',
    imageAlt: 'Real 10-node n8n workflow diagram for 24/7 WhatsApp AI customer support routing with Slack escalation and Google Sheets logging',
    shortDesc: 'Real 10-node n8n workflow that sanitizes inbound WhatsApp messages, generates AI answers, escalates complex cases to Slack, logs Google Sheets, and sends replies.',
    tools: ['n8n', 'OpenAI Agent', 'WhatsApp API', 'Slack', 'Google Sheets', 'JavaScript'],
    featuredOrder: 2,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'n8n WhatsApp AI Support Router Workflow | Sheharyar Siraj',
    metaDescription: 'Real 10-node n8n workflow diagram: inbound WhatsApp webhook, validation, OpenAI support specialist, Slack escalation alert, Sheets log, and reply.',
    directAnswer: 'This real 10-node n8n workflow automates 24/7 WhatsApp customer support by validating every incoming message, running an OpenAI support node, routing escalations to Slack for human handoff, logging the full record in Google Sheets, and replying automatically.',
    problem: 'Customer support messages on WhatsApp pile up overnight and during peak hours. Teams either leave buyers waiting or answer the same repetitive status and pricing questions manually without any audit log.',
    solution: 'I built a production-ready n8n flow with dual triggers (live inbound webhook plus manual test data), JavaScript input sanitization, structured AI response parsing, an IF escalation branch, Slack alerts for edge cases, Google Sheets logging, and outbound HTTP WhatsApp replies.',
    architectureSummary: 'Exact 10-node flow: Inbound Webhook / Manual Trigger -> Sample Test Data -> Sanitize & Validate Input -> AI Support Specialist (OpenAI) -> Parse & Normalize AI -> Check Escalation (IF) -> Slack Escalation Alert (branch) -> Log to Google Sheets -> Send WhatsApp Reply.',
    nodeCount: 10,
    highlights: [
      'Built-in manual trigger and sample test payload node for safe debugging',
      'JavaScript input sanitizer filtering empty or malformed webhook events',
      'OpenAI Support Specialist node returning normalized JSON fields',
      'Conditional escalation branch alerting human staff in Slack when confidence drops',
      'Persistent Google Sheets audit log recording every message, category, and reply',
      'Automated outbound reply via authenticated HTTP Request node'
    ],
    deliverables: [
      'Sanitized 10-Node n8n Workflow Architecture',
      'Input Validation & JSON Normalization Code Nodes',
      'Slack Escalation & Audit Logging Logic',
      'WhatsApp Webhook Reply Integration'
    ],
    outcomeNote: 'Honest build note: Diagram generated directly from my real 10-node n8n workflow with credential IDs removed. Ready to customize for clinics, stores, or service teams.',
    relatedServiceSlug: 'whatsapp-automation',
    relatedServiceLabel: 'WhatsApp Automation',
    relatedToolSlug: 'webhook-payload-tester',
    relatedToolLabel: 'Webhook Payload Tester',
    faqs: [
      {
        question: 'What happens if a customer asks something the AI should not answer?',
        answer: 'The Check Escalation IF node detects refund requests, complaints, or low-confidence prompts and sends a Slack alert so a human takes over right away.'
      },
      {
        question: 'Is this workflow tested safely without spamming real customers?',
        answer: 'Yes. It includes a dedicated Manual Trigger and Sample Test Data branch so updates can be verified end to end before live traffic runs.'
      },
      {
        question: 'Can you swap Google Sheets for HubSpot, Airtable, or a database?',
        answer: 'Yes. The logging node can connect to HubSpot, Pipedrive, Airtable, Notion, or PostgreSQL without changing the AI routing core.'
      }
    ]
  },
  {
    slug: 'n8n-ai-lead-scoring-outreach',
    category: 'ai-automation',
    title: 'AI Lead Scoring & Personalized Outreach Engine (Real n8n Workflow)',
    shortTitle: 'AI Lead Scoring Engine',
    badge: 'N8N • LEAD SCORING • GMAIL • SHEETS',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/n8n-ai-lead-scoring-outreach.webp',
    imageAlt: 'Real n8n workflow diagram for AI lead scoring and personalized outreach routing high-priority vs nurture leads to Google Sheets and Gmail',
    shortDesc: 'Real n8n workflow that cleans inbound form leads, scores buyer intent with AI, branches high-priority vs nurture paths, logs CRM sheets, and drafts personalized Gmail replies.',
    tools: ['n8n', 'LLM API', 'Gmail API', 'Google Sheets', 'Webhooks', 'JavaScript'],
    featuredOrder: 3,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'n8n AI Lead Scoring Workflow | Sheharyar Siraj',
    metaDescription: 'Real n8n workflow diagram: cleans inbound leads, scores intent via AI, splits high-priority and nurture paths, logs Google Sheets, and drafts Gmail replies.',
    directAnswer: 'This real n8n lead qualification workflow captures form submissions, cleans fields, calls an LLM to score buyer intent against editable rules, splits leads into High-Priority vs Nurture tracks, logs both to Google Sheets, and drafts personalized Gmail replies automatically.',
    problem: 'Sales teams waste hours reading every contact form submission manually. Hot buyers wait too long for a tailored reply while low-fit inquiries clutter the inbox.',
    solution: 'I engineered a 13-active-node n8n branching pipeline with a central editable Settings node, strict lead validation, AI scoring via HTTP API, threshold branching, separate CRM logs, and human-reviewable Gmail drafts tailored to each lead tier.',
    architectureSummary: 'Exact flow: Lead Webhook -> Settings Config -> Validate & Clean Lead -> Build AI Request -> AI Score Lead -> Parse & Score -> Score >= Threshold? (IF) -> [High-Priority Track: Build Email -> Log Sheet -> Draft Gmail] OR [Nurture Track: Build Email -> Log Sheet -> Draft Gmail].',
    nodeCount: 16,
    highlights: [
      'Central editable Settings node so scoring thresholds change in seconds',
      'Validation step cleaning email formatting and missing form fields',
      'Structured LLM scoring output with numeric score and reasoning',
      'Dual High-Priority and Nurture branches keeping follow-ups relevant',
      'Automatic Google Sheets logging inside separate prioritized tabs',
      'Safe Gmail Draft creation so teams review before sending'
    ],
    deliverables: [
      'Real Multi-Branch n8n Lead Scoring Workflow',
      'Central Scoring Rules & Prompt Builder Nodes',
      'High-Priority vs Nurture CRM Sheet Routing',
      'Personalized Gmail Draft Generation'
    ],
    outcomeNote: 'Honest build note: Diagram generated directly from my real n8n workflow (16 nodes including 3 canvas setup notes, 13 active execution nodes) with credentials sanitized.',
    relatedServiceSlug: 'workflow-automation-n8n',
    relatedServiceLabel: 'n8n Automation Expert',
    relatedToolSlug: 'n8n-error-handler-generator',
    relatedToolLabel: 'n8n Error Handler Generator',
    faqs: [
      {
        question: 'Why draft Gmail messages instead of sending immediately?',
        answer: 'Draft mode gives teams speed without risking awkward auto-sent emails. Once prompts are proven on live leads, any branch can switch to auto-send.'
      },
      {
        question: 'Can this connect to WordPress Contact Form 7, Elementor, or Gravity Forms?',
        answer: 'Yes. Any WordPress form plugin or webhook tool can POST straight into the Lead Webhook node in real time.'
      },
      {
        question: 'Can I customize the criteria used to score leads?',
        answer: 'Yes. Budget cues, company size, service fit, and location rules live inside the editable Settings node.'
      }
    ]
  },
  {
    slug: 'n8n-autonomous-wp-blog-engine',
    category: 'ai-automation',
    title: 'Autonomous AI Blog Engine for WordPress (Real n8n Workflow)',
    shortTitle: 'AI WordPress Blog Engine',
    badge: 'N8N • WORDPRESS REST • OPENAI • TELEGRAM',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/n8n-autonomous-wp-blog-engine.webp',
    imageAlt: 'Real 10-node n8n workflow diagram for automated WordPress blog drafting with Google Sheets queue, OpenAI, REST API, and Telegram alert',
    shortDesc: 'Real 10-node n8n workflow pulling keywords from Google Sheets on a daily cron or webhook, generating structured HTML + schema drafts, posting via WordPress REST API, and alerting Telegram.',
    tools: ['n8n', 'WordPress REST API', 'OpenAI', 'Google Sheets', 'Telegram', 'Schedule Cron'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'n8n WordPress AI Blog Engine | Sheharyar Siraj',
    metaDescription: 'Real 10-node n8n workflow: reads keyword queue from Sheets, builds slugs, drafts HTML and schema meta with OpenAI, posts to WordPress, alerts Telegram.',
    directAnswer: 'This real 10-node n8n workflow automates structured WordPress content drafting from a Google Sheets keyword queue on a daily 9 AM schedule or instant webhook, writes HTML with schema meta via OpenAI, creates the WordPress draft via REST API, updates the sheet status, and sends a Telegram notification.',
    problem: 'Creating, formatting, adding meta tags, and uploading regular blog drafts to WordPress takes hours each week and breaks publishing consistency.',
    solution: 'I built a multi-trigger n8n content pipeline (Manual test, Daily 9 AM schedule, and Instant webhook) that reads queued topics, builds clean URL slugs, generates structured HTML with metadata, pushes directly into WordPress via authenticated REST API, updates completion status, and notifies the owner on Telegram.',
    architectureSummary: 'Exact 10-node flow: Manual / Daily 9AM Schedule -> Read Keywords from Sheet -> (or Instant Webhook) -> Sanitizer & Slug Builder -> AI SEO Blog Writer (OpenAI) -> Parse HTML, Schema & Meta -> WordPress REST API Create Post -> Update Sheet Status -> Telegram Alert.',
    nodeCount: 10,
    highlights: [
      'Three trigger modes: manual test, daily 9 AM autopilot cron, and instant webhook',
      'Sanitizer and slug builder ensuring clean WordPress permalinks',
      'OpenAI writer node producing structured HTML headings and FAQ sections',
      'Parser node extracting clean title, meta description, and schema JSON safely',
      'Direct WordPress REST API publishing configured for Draft or Publish status',
      'Two-way Google Sheets status sync plus instant Telegram alert'
    ],
    deliverables: [
      '10-Node n8n WordPress Publishing Workflow',
      'Slug Sanitizer & HTML/Meta Parser Code Nodes',
      'Authenticated WordPress REST API Connector',
      'Sheet Status Sync & Telegram Notification Setup'
    ],
    outcomeNote: 'Honest build note: Diagram generated directly from my real 10-node n8n workflow. Recommended mode pushes posts as Drafts for human fact-checking before publishing.',
    relatedServiceSlug: 'custom-wordpress-development',
    relatedServiceLabel: 'Custom WordPress Developer',
    relatedToolSlug: 'n8n-error-handler-generator',
    relatedToolLabel: 'n8n Error Handler Generator',
    faqs: [
      {
        question: 'Can it save posts as Drafts so an editor reviews them first?',
        answer: 'Yes. Keeping the WordPress REST API status set to draft lets you verify facts, add custom visuals, and hit publish with one click.'
      },
      {
        question: 'Does it work with custom post types or WooCommerce product descriptions?',
        answer: 'Yes. Adjusting the REST endpoint adapts the exact same pipeline to custom post types, guides, or WooCommerce catalog updates.'
      },
      {
        question: 'How do you prevent duplicate posts from the same keyword?',
        answer: 'The Update Sheet Status node marks each processed keyword immediately so the daily cron skips completed rows.'
      }
    ]
  },
  {
    slug: 'n8n-rag-knowledge-pipeline',
    category: 'ai-automation',
    title: 'Google Drive to Pinecone RAG Indexing Pipeline (Real n8n Workflow)',
    shortTitle: 'RAG Indexing Pipeline',
    badge: 'N8N • PINECONE • OPENAI • RAG',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/n8n-rag-knowledge-pipeline.webp',
    imageAlt: 'Real 8-node n8n RAG workflow diagram pulling Google Drive documents, chunking text, generating OpenAI embeddings, and upserting into Pinecone',
    shortDesc: 'Real 8-node n8n RAG ingestion pipeline that discovers Google Drive files, downloads binaries, batches items, chunks text recursively, embeds via OpenAI, and upserts vectors to Pinecone.',
    tools: ['n8n', 'Pinecone', 'OpenAI Embeddings', 'Google Drive', 'Text Splitter', 'RAG'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'n8n Pinecone RAG Indexing Workflow | Sheharyar Siraj',
    metaDescription: 'Real 8-node n8n RAG pipeline diagram: Google Drive search, download, loop batching, recursive text splitting, OpenAI embeddings, and Pinecone upsert.',
    directAnswer: 'This real 8-node n8n RAG indexing workflow turns static Google Drive documents into searchable vector memory inside Pinecone by downloading each file, looping through batches, splitting text into overlapping chunks, creating OpenAI embeddings, and storing clean vectors for AI chatbots.',
    problem: 'SOPs, product guides, and clinic policies sit trapped inside Google Drive folders where website chatbots and internal AI assistants cannot read or cite them accurately.',
    solution: 'I built an automated ingestion pipeline in n8n connecting Google Drive discovery and binary downloads through a Loop Over Items batcher into Pinecone Vector Store backed by OpenAI Embeddings, Default Data Loader, and a Recursive Character Text Splitter.',
    architectureSummary: 'Exact 8-node flow: Manual Trigger -> Search Drive Files -> Download Document -> Loop Over Items -> Pinecone Vector Store (fed by AI sub-nodes: OpenAI Embeddings, Default Data Loader, and Recursive Character Text Splitter).',
    nodeCount: 8,
    highlights: [
      'Automated Google Drive folder discovery and binary file download',
      'Loop Over Items batching preventing memory spikes on larger document sets',
      'Recursive Character Text Splitter creating clean overlapping chunks',
      'OpenAI Embeddings sub-node producing consistent vector representations',
      'Direct Pinecone Vector Store upsert ready for instant chatbot retrieval',
      'Modular sub-node layout allowing easy swap to Supabase pgvector or Qdrant'
    ],
    deliverables: [
      '8-Node n8n RAG Ingestion Pipeline',
      'Chunking & Metadata Loader Configuration',
      'OpenAI Embeddings & Pinecone Vector Store Setup',
      'Chatbot Retrieval Blueprint'
    ],
    outcomeNote: 'Honest build note: Diagram generated directly from my real 8-node n8n workflow with private folder IDs, agency references, and API keys stripped out.',
    relatedServiceSlug: 'ai-chatbots-rag',
    relatedServiceLabel: 'AI Chatbot Developer',
    relatedToolSlug: 'rag-context-token-calculator',
    relatedToolLabel: 'RAG Token Calculator',
    faqs: [
      {
        question: 'Which document types work best in this RAG indexing flow?',
        answer: 'PDFs, plain text manuals, product FAQ sheets, Google Docs exported cleanly, and SOP handbooks work smoothly once chunked.'
      },
      {
        question: 'Why chunk documents instead of sending the whole file to the LLM?',
        answer: 'Chunking retrieves only the relevant paragraphs for each user question, cutting token cost and preventing made-up answers.'
      },
      {
        question: 'Can you schedule this pipeline to run nightly or on file upload?',
        answer: 'Yes. Swapping the manual trigger for a Google Drive Updated trigger or daily schedule keeps your chatbot memory continuously fresh.'
      }
    ]
  },

  // ================= DASHBOARDS & EXCEL (mapped from DASHBOARD_PROJECTS) =================
  ...DASHBOARD_PROJECTS.filter((d) =>
    ['dash-sales-financial-excel', 'dash-marketing-growth-bi', 'dash-cloud-migration-powerbi', 'dash-seo-audit-traffic'].includes(d.id)
  ).map((d, idx) => {
    const slugMap: Record<string, string> = {
      'dash-sales-financial-excel': 'executive-sales-financial-kpi-model',
      'dash-marketing-growth-bi': 'omni-channel-marketing-power-bi-dashboard',
      'dash-cloud-migration-powerbi': 'cloud-migration-governance-power-bi',
      'dash-seo-audit-traffic': 'web-traffic-audit-telemetry-dashboard',
    };
    const slug = slugMap[d.id] || d.id;
    const isFlagship = idx < 2;
    const title = cleanText(d.title);
    const shortDesc = cleanText(d.shortDesc);
    return {
      slug,
      category: 'dashboards' as WorkCategorySlug,
      title,
      shortTitle: title.split('&')[0].trim(),
      badge: cleanText(d.badge),
      buildLabel: 'Portfolio Build' as BuildLabel,
      image: d.image,
      imageAlt: `${title} dashboard preview built with ${d.tool}`,
      shortDesc,
      tools: d.tools,
      featuredOrder: idx + 1,
      publishPage: isFlagship,
      schemaType: 'CreativeWork' as const,
      metaTitle: `${title.slice(0, 42)} | Sheharyar Siraj`,
      metaDescription: shortDesc.slice(0, 152),
      directAnswer: `${title} is a ${d.tool} reporting build showing how raw operational exports transform into clear KPI visuals, trend breakdowns, and decision-ready executive views.`,
      problem: 'Leadership teams often receive raw CSV exports and disconnected tabs every week, spending hours reconciling numbers manually before seeing revenue trends or channel performance.',
      solution: cleanText(d.fullDesc),
      architectureSummary: `Built with ${d.tool}. Structured around normalized source tables, calculated KPI measures, and visual filters designed for fast monthly and quarterly reviews.`,
      highlights: d.chartsIncluded.map(cleanText),
      deliverables: d.deliverables.map(cleanText),
      outcomeNote: 'Honest build note: Portfolio Build demonstrating dashboard structure, KPI modeling, and reporting clarity. Custom client builds connect directly to your own data sources.',
      relatedServiceSlug: d.category === 'Advanced Excel' ? 'excel-automation-data-cleaning' : 'data-analytics-power-bi',
      relatedServiceLabel: d.category === 'Advanced Excel' ? 'Excel Automation & Data Cleaning' : 'Power BI Dashboard Developer',
      githubUrl: d.githubUrl,
      faqs: [
        {
          question: 'Can you rebuild this dashboard using our own CSV, SQL, or CRM data?',
          answer: 'Yes. The KPI layout and visual structure can be connected directly to your Excel files, Google Sheets, SQL database, or CRM exports.'
        },
        {
          question: 'Do you include documentation so my team can refresh the data?',
          answer: 'Yes. Every dashboard handover includes clear data-refresh steps and field definitions so your team stays self-sufficient.'
        },
        {
          question: 'Can we preview a working sample before starting?',
          answer: 'Yes. Request a free demo on /free-demo/ and share a sanitized sample dataset to see a working view first.'
        }
      ]
    };
  }),

  // ================= DATA SCIENCE & ML (mapped from DASHBOARD_PROJECTS) =================
  ...DASHBOARD_PROJECTS.filter((d) =>
    ['dash-internee-lms-churn', 'dash-internee-homepage-ab-testing', 'dash-internee-competitor-pricing', 'dash-internee-resume-screening', 'dash-internee-social-analytics', 'dash-customer-churn-streamlit', 'dash-housing-data-report'].includes(d.id)
  ).map((d, idx) => {
    const slugMap: Record<string, string> = {
      'dash-internee-lms-churn': 'lms-learner-churn-prediction-engine',
      'dash-internee-homepage-ab-testing': 'homepage-ab-testing-ga4-experimentation',
      'dash-internee-competitor-pricing': 'competitor-pricing-intelligence-pipeline',
      'dash-internee-resume-screening': 'automated-resume-screening-nlp-engine',
      'dash-internee-social-analytics': 'social-media-engagement-analytics-pipeline',
      'dash-customer-churn-streamlit': 'customer-churn-prediction-streamlit-app',
      'dash-housing-data-report': 'housing-market-valuation-analytics',
    };
    const slug = slugMap[d.id] || d.id;
    const isInternee = d.client.toLowerCase().includes('internee');
    const isFlagship = idx < 2;
    const title = cleanText(d.title);
    const shortDesc = cleanText(d.shortDesc);
    return {
      slug,
      category: 'data-science' as WorkCategorySlug,
      title,
      shortTitle: title.split('&')[0].trim(),
      badge: cleanText(d.badge),
      buildLabel: (isInternee ? 'Internship Project' : 'Portfolio Build') as BuildLabel,
      image: d.image,
      imageAlt: `${title} data science charts and results preview`,
      shortDesc,
      tools: d.tools,
      featuredOrder: idx + 1,
      publishPage: isFlagship,
      schemaType: 'CreativeWork' as const,
      metaTitle: `${title.slice(0, 42)} | Sheharyar Siraj`,
      metaDescription: shortDesc.slice(0, 152),
      directAnswer: `${title} is a ${isInternee ? 'virtual internship' : 'portfolio'} data science build using ${d.tool} to turn raw behavioral records into validated predictions and clear action queues.`,
      problem: 'Raw logs, user events, and pricing pages hold valuable patterns, yet teams without repeatable Python pipelines rely on guesswork when prioritizing retention, UX experiments, or pricing tiers.',
      solution: cleanText(d.fullDesc),
      architectureSummary: `Implemented in ${d.tool} with repeatable data cleaning, validation checks, visual diagnostics, and exported reporting artifacts.`,
      highlights: d.chartsIncluded.map(cleanText),
      deliverables: d.deliverables.map(cleanText),
      outcomeNote: isInternee
        ? 'Honest build note: Completed as part of the Internee.pk virtual internship track. Code and charts are linked cleanly for technical review.'
        : 'Honest build note: Independent Portfolio Build demonstrating Python analytics, machine learning evaluation, and interactive reporting.',
      relatedServiceSlug: 'data-science',
      relatedServiceLabel: 'Data Science & ML Services',
      githubUrl: d.githubUrl,
      faqs: [
        {
          question: 'Can you verify the code and statistical checks?',
          answer: d.githubUrl
            ? 'Yes. The full Python pipeline, charts, and documentation are available on the linked GitHub repository.'
            : 'Yes. All pipelines follow repeatable train/test validation and reproducible Python notebooks.'
        },
        {
          question: 'Can a business deploy a model like this in production?',
          answer: 'Yes. Scoring pipelines can run on a schedule or expose an API webhook connecting predictions straight to your CRM or n8n workflows.'
        },
        {
          question: 'What data do you need to start a churn or analytics project?',
          answer: 'A sanitized historical CSV or SQL table with user activity dates and outcome labels is enough to test feasibility in a free demo.'
        }
      ]
    };
  }),

  // ================= WORDPRESS & WOOCOMMERCE (mapped from WORDPRESS_PROJECTS) =================
  ...WORDPRESS_PROJECTS.map((w, idx) => {
    const isFlagship = w.id === 'usa-01-beauty-elite' || w.id === 'uk-06-ls-legal-solicitors';
    const featuredIds = ['usa-01-beauty-elite', 'ae-01-royal-fitout', 'uk-06-ls-legal-solicitors'];
    const featuredPos = featuredIds.indexOf(w.id);
    const title = cleanText(w.title);
    const shortDesc = cleanText(w.shortDesc);
    return {
      slug: w.id,
      category: 'websites' as WorkCategorySlug,
      title,
      shortTitle: title.split(',')[0].trim(),
      badge: cleanText(w.badge),
      buildLabel: (w.isSample ? 'Sample build' : 'Website Build') as BuildLabel,
      image: w.image,
      imageAlt: `${title} website layout showcase`,
      shortDesc,
      tools: w.tags.slice(0, 5),
      featuredOrder: featuredPos >= 0 ? featuredPos + 1 : idx + 10,
      publishPage: isFlagship,
      schemaType: 'CreativeWork' as const,
      metaTitle: `${title.slice(0, 42)} | Sheharyar Siraj`,
      metaDescription: shortDesc.slice(0, 152),
      directAnswer: `${title} showcases a mobile-first service website layout designed for clarity, fast loading, and direct booking or WhatsApp inquiries.`,
      problem: 'Local service businesses often lose mobile visitors due to slow, cluttered pages, missing trust proof, and buried contact or booking options.',
      solution: cleanText(w.fullDesc),
      architectureSummary: cleanText(w.metrics.architecture),
      highlights: w.features.map(cleanText),
      deliverables: w.deliverables.map(cleanText),
      outcomeNote: w.isSample
        ? 'Honest build note: Speculative Sample build created to demonstrate layout quality and local conversion structure. Not a paid client claim.'
        : 'Honest build note: Website showcase build demonstrating layout design, mobile responsiveness, and clear lead-capture flows.',
      relatedServiceSlug: 'custom-wordpress-development',
      relatedServiceLabel: 'Custom WordPress Developer',
      faqs: [
        {
          question: 'Can you build a similar WordPress site for my business?',
          answer: 'Yes. Layouts are tailored to your branding, services, mobile speed goals, and contact or booking flows.'
        },
        {
          question: 'Can WhatsApp, AI chat, or CRM automation be added?',
          answer: 'Yes. Forms and booking buttons can connect straight to WhatsApp, n8n, Google Sheets, HubSpot, or a RAG chatbot.'
        },
        {
          question: 'Do you offer a sample before full payment?',
          answer: 'Yes. Request a free demo on /free-demo/ and see the direction before committing to the full build.'
        }
      ]
    };
  }),
];

export const WORK_ITEMS: WorkItem[] = MANUAL_WORK_ITEMS;

export function getWorkCategory(slug: string): WorkCategory | undefined {
  return WORK_CATEGORIES.find((c) => c.slug === slug);
}

export function getWorkItemsByCategory(slug: WorkCategorySlug): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.category === slug).sort(
    (a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999)
  );
}

export function getFeaturedWorkItems(slug: WorkCategorySlug, count = 3): WorkItem[] {
  return getWorkItemsByCategory(slug).slice(0, count);
}

export function getWorkItem(categorySlug: string, projectSlug: string): WorkItem | undefined {
  return WORK_ITEMS.find(
    (item) => item.category === categorySlug && item.slug === projectSlug
  );
}

export function getPublishedWorkPages(): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.publishPage);
}
