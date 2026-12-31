import { DASHBOARD_PROJECTS } from './dashboardPortfolioData';
import { WORDPRESS_PROJECTS } from './wordpressPortfolioData';

export type WorkCategorySlug =
  | 'saas-products'
  | 'ai-websites'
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
  liveUrl?: string;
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
    slug: 'ai-websites',
    title: 'AI-Powered Websites',
    shortTitle: 'AI Websites',
    eyebrow: 'AI-BUILT WEB APPS & INTERACTIVE SITES',
    h1: 'AI-powered websites, calculator suites and interactive web apps',
    metaTitle: 'AI-Powered Websites & Web Apps Portfolio | Sheharyar Siraj',
    metaDescription: 'Portfolio of live AI-built websites including sheharyarsiraj.com, GulfCalc, TenantNotice, AIO Calculator, 3D showcase sites, and top WordPress builds.',
    intro: 'Live web platforms built end to end with AI-assisted development, clean frontend engineering, client-side calculation engines, and conversion-focused WordPress layouts.',
    directAnswer: 'This category showcases real AI-built websites and interactive web platforms engineered by Sheharyar Siraj, including sheharyarsiraj.com, GulfCalc, TenantNotice, AIO Calculator, Strata Build 3D, Lumiere Dental Studio, and selected business websites.',
    homepageSubtitle: 'Live AI-built websites, multi-country calculator suites, legal document tools, and fast interactive showcases.',
    viewAllLabel: 'View all AI websites',
    relatedServiceSlug: 'vibe-coding-engineering',
    relatedServiceLabel: 'Vibe Coding Developer',
    secondaryServiceSlug: 'ai-product-engineering',
    secondaryServiceLabel: 'AI Product Engineering & MVPs',
    keywords: ['AI website developer', 'vibe coding portfolio', 'AI-powered websites', 'calculator web app developer', 'Claude Code developer'],
    faqs: [
      {
        question: 'Are these AI-powered websites actually live?',
        answer: 'Yes. Platforms like sheharyarsiraj.com, gulfcalc.tech, tenantnotice.online, aio-calculator.com, Strata Build, and Lumiere Dental Studio are all live web builds captured directly from the real site.'
      },
      {
        question: 'Do you build custom web tools and calculators alongside marketing sites?',
        answer: 'Yes. I build both conversion-focused websites and interactive browser-side calculator engines, legal/document generators, and 3D product showcases.'
      },
      {
        question: 'Can you convert or rescue a vibe coded website into production?',
        answer: 'Yes. I review, fix layout or data issues, add clean SEO/schema markup, optimize mobile speed, and launch AI-built sites reliably on Hostinger, Cloudflare Pages, or WordPress.'
      },
      {
        question: 'Can you also pair WordPress or WooCommerce with AI features?',
        answer: 'Yes. WordPress sites can connect directly to RAG chatbots, WhatsApp booking, voice AI receptionists, and n8n automation workflows.'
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
    slug: 'salonpulse-2027-pro',
    category: 'saas-products',
    title: 'SalonPulse 2027 Pro: Beauty Studio Booking, Booth Rent & Cashbook',
    shortTitle: 'SalonPulse 2027 Pro',
    badge: 'SALON OPS • BOOTH RENT • P&L',
    buildLabel: 'Product Build',
    image: '/assets/images/work/salonpulse-2027-pro.webp',
    imageAlt: 'SalonPulse 2027 Pro live dashboard showing service revenue, booth rent expenses, monthly cashflow chart, and rebooking alerts',
    shortDesc: 'Offline salon and studio dashboard tracking service and retail revenue, booth rent vs profit, client rebooking due alerts, and appointment scheduling.',
    tools: ['HTML/CSS/JS', 'IndexedDB', 'Cashflow Charts', 'Booking Log', 'Excel Sync'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'SalonPulse 2027 Salon Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: offline salon and beauty studio app tracking bookings, booth rent, retail mix, rebooking alerts, and monthly profit.',
    directAnswer: 'SalonPulse 2027 Pro is a real offline-first salon and beauty studio dashboard designed to track service and retail revenue, booth rent expenses, overdue client rebooking alerts, and tax reserves without monthly software fees.',
    problem: 'Independent salons and beauty studios lose repeat appointments and miscalculate booth-rent profitability when bookings, tips, retail products, and supply expenses sit inside paper logs.',
    solution: 'I built an interactive browser dashboard displaying monthly studio cashflow, service mix breakdowns (hair, lash/brow, facial, nails), low-stock alerts, overdue rebooking queues, and local PC database backups.',
    architectureSummary: 'Responsive local-first web application powered by IndexedDB storage, Starter/Pro workspace modes, dynamic SVG cashflow charts, and CSV/Excel ledger export.',
    highlights: [
      'Service plus retail revenue summary separating tips and net studio profit',
      'Monthly cashflow comparison charting income vs booth rent and supplies',
      'Revenue goal bar and service mix donut across hair, lash, facial, and nail categories',
      'Automatic alerts flagging clients overdue for rebooking beyond 35 days',
      'Low backbar stock reminders and upcoming appointment schedule panel'
    ],
    deliverables: [
      'Interactive Offline Salon Management Dashboard',
      'Booking, Client Formula & Booth Rent Ledger Views',
      'Local IndexedDB Backup & CSV Export Flow',
      'Companion Structured Spreadsheet Model'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample studio data.',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    faqs: [
      {
        question: 'Can you connect this salon dashboard to WhatsApp or AI booking calls?',
        answer: 'Yes. Appointment booking flows via WhatsApp or Vapi voice receptionists can log directly into a live database or Google Sheet powering this exact dashboard.'
      },
      {
        question: 'Does it work offline without cloud subscriptions?',
        answer: 'Yes. All client formulas, bookings, and ledgers live locally inside the browser vault with one-click JSON backup.'
      },
      {
        question: 'Can it be tailored for multi-branch barbershops or spas?',
        answer: 'Yes. Request a free demo to explore multi-staff commissions, branch comparisons, and cloud sync options.'
      }
    ]
  },
  {
    slug: 'paygrid-2027-pro',
    category: 'saas-products',
    title: 'PayGrid 2027 Pro: Team Timesheet, Overtime & Pay Stub OS',
    shortTitle: 'PayGrid 2027 Pro',
    badge: 'PAYROLL OPS • OVERTIME • PAY STUBS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/paygrid-2027-pro.webp',
    imageAlt: 'PayGrid 2027 Pro live payroll dashboard showing weekly timesheets, automatic 1.5x overtime calculation, employer cost, and pay stub generator',
    shortDesc: 'Small-business payroll register calculating gross pay, 1.5x overtime hours over 40 hrs/week, employer tax burden, PDF pay stubs, and WhatsApp stubs.',
    tools: ['HTML/CSS/JS', 'Payroll Logic', 'PDF Pay Stubs', 'WhatsApp Alerts', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'PayGrid 2027 Payroll & Timesheet App | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: team timesheet and payroll register automating 1.5x overtime, withholding taxes, PDF pay stubs, and WhatsApp stub sharing.',
    directAnswer: 'PayGrid 2027 Pro is a browser-based team timesheet and payroll dashboard that computes gross pay, automatic 1.5x overtime over 40 weekly hours, tax withholding, true employer cost, and instant PDF or WhatsApp pay stubs.',
    problem: 'Small cafes, shops, and agencies waste hours every Friday double-checking timesheet hours, manual overtime multipliers, and employee pay stub PDFs.',
    solution: 'I built a fast local-first payroll interface featuring instant weekly shift entry, automatic overtime flagging, employer tax burden rollups, active payroll register tables, and one-click pay stub exports.',
    architectureSummary: 'Client-side payroll computation engine handling regular vs 1.5x overtime splits, tax percentage deductions, and printable pay stub generation paired with CSV/Excel export.',
    highlights: [
      'True employer cost, gross payroll, net pay, and overtime hour KPI cards',
      'Weekly shift logger automatically flagging hours past 40 as 1.5x overtime',
      'Active payroll register listing hourly rate, deductions, and net take-home pay',
      'One-click Pay Stub PDF preview and WhatsApp stub message triggers',
      '941 tax burden summary and local backup export compatibility'
    ],
    deliverables: [
      'Interactive Timesheet & Payroll Register Dashboard',
      'Automatic Overtime & Tax Calculation Engine',
      'Printable Pay Stub Layout & WhatsApp Triggers',
      'Excel/CSV Export Compatibility'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample cafe team data.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Can tax and overtime rules be customized for UK, UAE, or Canada?',
        answer: 'Yes. Every deduction rate, overtime threshold, and currency format lives in editable setup logic.'
      },
      {
        question: 'Is this a replacement for licensed tax-filing software?',
        answer: 'No. It streamlines weekly timesheet math, internal pay registers, and pay stub sharing; official tax filings should always follow local regulations.'
      },
      {
        question: 'Can you connect biometric or Google Form check-ins to this register?',
        answer: 'Yes. n8n automation can sync daily shift submissions straight into your payroll sheet or app.'
      }
    ]
  },
  {
    slug: 'flipledger-2027-pro',
    category: 'saas-products',
    title: 'FlipLedger 2027 Pro: Reseller Inventory, Profit & ROI Tracker',
    shortTitle: 'FlipLedger 2027 Pro',
    badge: 'RESELLER OPS • INVENTORY • ROI',
    buildLabel: 'Product Build',
    image: '/assets/images/work/flipledger-2027-pro.webp',
    imageAlt: 'FlipLedger 2027 Pro live reseller profit and inventory dashboard UI screenshot',
    shortDesc: 'Inventory, purchase cost, platform fee, shipping, and real net-profit ROI tracker built for resellers and flipping businesses.',
    tools: ['HTML/CSS/JS', 'ROI Formulas', 'Inventory Log', 'Profit Charts', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'FlipLedger 2027 Reseller Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: reseller inventory and profit tracker computing purchase cost, platform fees, shipping deductions, and exact net ROI.',
    directAnswer: 'FlipLedger 2027 Pro tracks sourced inventory, buy price, repair/prep expenses, marketplace fees, shipping costs, and realized net profit so resellers see true ROI per item.',
    problem: 'Resellers see gross sales payouts hit their bank account without knowing which flips actually earned money after fees, shipping, storage, and unsold dead stock.',
    solution: 'I built an offline-ready inventory and profit dashboard that logs every sourced item from buy to sale and calculates true net profit and margin percentage automatically.',
    architectureSummary: 'Client-side item ledger tracking status (Listed, Sold, Aging), automatic fee and shipping deductions, summary KPI cards, and CSV/Excel backup export.',
    highlights: [
      'Real net profit per item after subtracting fees, shipping, and prep cost',
      'Live aging inventory tracking to spotlight slow-moving stock',
      'ROI percentage and revenue overview KPI cards',
      'Fast item logging with instant margin preview',
      'CSV and Excel export for quarterly tax review'
    ],
    deliverables: [
      'Interactive Reseller Inventory & Profit App',
      'Net ROI & Fee Deduction Calculator',
      'Aging Stock Status Tracker',
      'Companion Spreadsheet Export'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample inventory data.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Can you adapt this for WooCommerce or Shopify SKU margins?',
        answer: 'Yes. The exact same margin logic works with automated WooCommerce or Shopify order sync via n8n or Power BI.'
      },
      {
        question: 'Does it track unsold inventory capital separately from realized profit?',
        answer: 'Yes. Active cost tied up in stock is separated from net cash earned on completed sales.'
      },
      {
        question: 'Can it export reports for an accountant?',
        answer: 'Yes. One-click CSV export outputs clean structured rows ready for Excel or bookkeeping review.'
      }
    ]
  },
  {
    slug: 'buildcost-2027-pro',
    category: 'saas-products',
    title: 'BuildCost 2027 Pro: Contractor Job Costing & Bid Estimator',
    shortTitle: 'BuildCost 2027 Pro',
    badge: 'CONSTRUCTION • JOB COSTING • BIDS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/buildcost-2027-pro.webp',
    imageAlt: 'BuildCost 2027 Pro live contractor job costing and estimate dashboard screenshot',
    shortDesc: 'Contractor job costing, materials vs labor budget tracking, change orders, and client bid margin dashboard built for trades and remodelers.',
    tools: ['HTML/CSS/JS', 'Job Costing', 'Bid Estimator', 'Budget Tracking', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'BuildCost 2027 Contractor Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: contractor job costing and estimate app comparing quoted vs actual materials, labor spend, and project margins.',
    directAnswer: 'BuildCost 2027 Pro helps contractors and remodelers compare estimated bid budgets against actual material, subcontractor, and labor costs per job before margins disappear.',
    problem: 'Trades and renovation firms often win bids that look profitable on paper, only to discover overruns in lumber, labor hours, or untracked change orders after handover.',
    solution: 'I created a clear job costing dashboard with itemized estimates, actual cost entries, variance alerts, and client payment status tracking.',
    architectureSummary: 'Browser-based project ledger linking job estimates, material/labor expense categories, live variance math, and clean export workflows.',
    highlights: [
      'Estimated vs actual cost variance highlighted clearly per project',
      'Breakdown across materials, crew labor, and subcontractor invoices',
      'Margin protection preview when drafting new client bids',
      'Milestone deposit and remaining balance tracking',
      'Clean CSV export for accounting handover'
    ],
    deliverables: [
      'Contractor Job Costing & Bid Dashboard',
      'Materials & Labor Variance Calculator',
      'Payment Milestone Ledger',
      'Spreadsheet Backup Flow'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample project data.',
    relatedServiceSlug: 'data-analytics-power-bi',
    relatedServiceLabel: 'Power BI Dashboard Developer',
    faqs: [
      {
        question: 'Can this connect to a multi-project Power BI dashboard?',
        answer: 'Yes. Larger construction teams often sync job sheets directly into Power BI to monitor portfolio margins in real time.'
      },
      {
        question: 'Can you add a custom PDF quote generator with my logo?',
        answer: 'Yes. Branded PDF bid estimates can be customized for your trades business.'
      },
      {
        question: 'Does it track change orders separately?',
        answer: 'Yes. Additional client-approved work can be logged cleanly alongside the base bid.'
      }
    ]
  },
  {
    slug: 'stayhost-2027-pro',
    category: 'saas-products',
    title: 'StayHost 2027 Pro: Short-Term Rental & Airbnb P&L Dashboard',
    shortTitle: 'StayHost 2027 Pro',
    badge: 'AIRBNB • OCCUPANCY • HOST P&L',
    buildLabel: 'Product Build',
    image: '/assets/images/work/stayhost-2027-pro.webp',
    imageAlt: 'StayHost 2027 Pro live short-term rental and Airbnb revenue P&L dashboard screenshot',
    shortDesc: 'Property revenue, cleaning turnover fees, occupancy tracking, maintenance log, and net profit dashboard for Airbnb and STR hosts.',
    tools: ['HTML/CSS/JS', 'STR Analytics', 'Occupancy KPIs', 'Host P&L', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'StayHost 2027 Airbnb Host Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: short-term rental P&L dashboard tracking occupancy, cleaning fees, maintenance costs, and net payout per property.',
    directAnswer: 'StayHost 2027 Pro gives short-term rental hosts a clear per-property P&L view tracking nightly payouts, cleaning turnovers, platform fees, utilities, and occupancy across listings.',
    problem: 'Hosts managing multiple Airbnb or Booking.com properties lose clarity on net cashflow when cleaning payouts, supplies, repairs, and taxes sit scattered across platform CSVs.',
    solution: 'I built a streamlined host dashboard aggregating booking payouts, deductible expenses, occupancy metrics, and property-level profitability inside one screen.',
    architectureSummary: 'Client-side rental ledger grouping payouts and expenses by unit, computing net margin and occupancy KPIs with structured export.',
    highlights: [
      'Gross payout vs cleaning, maintenance, and utility expense breakdown',
      'Unit-level net profit tracking across multiple rental properties',
      'Occupancy and average booking value summary metrics',
      'Maintenance expense tagging for tax-ready year-end review',
      'Clean CSV export for accountants or Power BI imports'
    ],
    deliverables: [
      'Short-Term Rental P&L Dashboard',
      'Multi-Unit Expense & Turnover Log',
      'Occupancy & Payout KPI Cards',
      'CSV Export & Spreadsheet Sync'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample host data.',
    relatedServiceSlug: 'data-analytics-power-bi',
    relatedServiceLabel: 'Power BI Dashboard Developer',
    faqs: [
      {
        question: 'Can you automate Airbnb or Booking.com CSV imports?',
        answer: 'Yes. Power Query or Python scripts can normalize exported platform CSVs automatically into Power BI or Excel.'
      },
      {
        question: 'Does it work for single-unit hosts and small property managers?',
        answer: 'Yes. Filters let you review one apartment or total portfolio performance side by side.'
      },
      {
        question: 'Can it pair with guest WhatsApp check-in automation?',
        answer: 'Yes. Check-in instructions and turnover cleaner pings can be automated cleanly using n8n and WhatsApp.'
      }
    ]
  },
  {
    slug: 'rentroll-2027-pro',
    category: 'saas-products',
    title: 'RentRoll 2027 Pro: Landlord Rent Collection & Property Ledger',
    shortTitle: 'RentRoll 2027 Pro',
    badge: 'PROPERTY MGMT • RENT ROLL • LEASES',
    buildLabel: 'Product Build',
    image: '/assets/images/work/rentroll-2027-pro.webp',
    imageAlt: 'RentRoll 2027 Pro live landlord rent roll and tenant payment dashboard screenshot',
    shortDesc: 'Monthly rent roll, late payment flags, lease expiry tracker, security deposit ledger, and net property cashflow dashboard.',
    tools: ['HTML/CSS/JS', 'Rent Roll', 'Lease Alerts', 'Tenant Ledger', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'RentRoll 2027 Landlord Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: landlord rent roll dashboard tracking tenant payments, late balances, lease expirations, and maintenance expenses.',
    directAnswer: 'RentRoll 2027 Pro helps small landlords and property managers track monthly rent collected, overdue balances, upcoming lease renewals, and maintenance costs in one clean ledger.',
    problem: 'Landlords with 3 to 50 units rely on scattered bank screenshots and messages to remember who paid, who owes late fees, and which leases expire next quarter.',
    solution: 'I built an interactive rent roll interface displaying paid, partial, and late statuses, maintenance expense tracking, and net rental yield summaries.',
    architectureSummary: 'Unit-linked tenant payment ledger calculating outstanding balances, lease countdown warnings, and monthly property income statements.',
    highlights: [
      'Monthly rent collected vs unpaid and overdue tenant balances',
      'Unit-by-unit payment status with quick reminder action triggers',
      'Lease expiration tracking preventing surprise vacancies',
      'Maintenance and repair expense log per property',
      'Exportable rent roll summary for lenders or tax prep'
    ],
    deliverables: [
      'Interactive Rent Roll & Tenant Dashboard',
      'Late Balance & Lease Expiry Tracker',
      'Property Expense Ledger',
      'Structured CSV/Excel Export'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample property data.',
    relatedServiceSlug: 'excel-automation-data-cleaning',
    relatedServiceLabel: 'Excel Automation & Data Cleaning',
    faqs: [
      {
        question: 'Can overdue rent reminders go out automatically via WhatsApp or email?',
        answer: 'Yes. Connecting the ledger to n8n triggers polite payment reminders automatically before and after due dates.'
      },
      {
        question: 'Does it track security deposits separately from rent income?',
        answer: 'Yes. Refundable deposits stay separated from operating rental income.'
      },
      {
        question: 'Can it scale into a custom tenant portal web app?',
        answer: 'Yes. Request a free demo to explore tenant logins, maintenance tickets, and online payment links.'
      }
    ]
  },
  {
    slug: 'stockbar-2027-pro',
    category: 'saas-products',
    title: 'StockBar 2027 Pro: Inventory Reorder, Shrinkage & COGS OS',
    shortTitle: 'StockBar 2027 Pro',
    badge: 'INVENTORY • LOW STOCK • COGS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/stockbar-2027-pro.webp',
    imageAlt: 'StockBar 2027 Pro live inventory stock level, reorder alerts, and COGS dashboard screenshot',
    shortDesc: 'Hospitality and retail inventory dashboard tracking par levels, low-stock reorder alerts, vendor spend, and cost-of-goods margin.',
    tools: ['HTML/CSS/JS', 'Inventory KPIs', 'COGS Logic', 'Reorder Alerts', 'CSV Export'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'StockBar 2027 Inventory Dashboard | Sheharyar Siraj',
    metaDescription: 'Real dashboard screenshot: inventory and COGS dashboard flagging low-stock par levels, reorder quantities, supplier spend, and shrinkage.',
    directAnswer: 'StockBar 2027 Pro gives cafes, bars, and small retail stores live visibility into on-hand stock counts, par reorder alerts, vendor spend, and cost-of-goods percentages.',
    problem: 'Running out of top-selling items during peak hours or over-ordering perishable stock kills cashflow when counts live only on clipboards.',
    solution: 'I created an interactive inventory control dashboard tracking unit counts, reorder thresholds, purchase costs, and waste or shrinkage variance.',
    architectureSummary: 'SKU-level browser ledger comparing on-hand quantities against target par levels to generate reorder lists and COGS summaries automatically.',
    highlights: [
      'Automatic low-stock and reorder-now alerts based on par thresholds',
      'Total inventory valuation and vendor spend tracking',
      'Shrinkage, waste, and variance logging per item',
      'Fast count updates designed for tablet or desktop checks',
      'CSV export ready for supplier purchase orders or accounting'
    ],
    deliverables: [
      'Interactive Inventory & Reorder Dashboard',
      'Par-Level Alert & Shrinkage Tracker',
      'Supplier Cost & COGS Summary',
      'Exportable Purchase Order Sheet'
    ],
    outcomeNote: 'Honest build note: Independent Product Build shown with real screenshot captured directly from the live dashboard app using sample SKU data.',
    relatedServiceSlug: 'data-analytics-power-bi',
    relatedServiceLabel: 'Power BI Dashboard Developer',
    faqs: [
      {
        question: 'Can you sync inventory alerts to Slack or WhatsApp?',
        answer: 'Yes. n8n automation can send an instant daily low-stock digest to Slack, Telegram, or WhatsApp.'
      },
      {
        question: 'Can this connect with WooCommerce product stock?',
        answer: 'Yes. Live stock tables can sync with WooCommerce REST APIs for unified tracking.'
      },
      {
        question: 'Does it support multiple storage rooms or branches?',
        answer: 'Yes. Custom versions add location filters and inter-branch stock transfers.'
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

  // ================= AI-POWERED WEBSITES (6 live AI-built + 4 curated WordPress picks) =================
  {
    slug: 'sheharyarsiraj-portfolio',
    category: 'ai-websites',
    title: 'Sheharyar Siraj Portfolio: AI-Built Static Site, Chatbot & Voice Bot',
    shortTitle: 'sheharyarsiraj.com',
    badge: 'REACT • VITE • AI CHAT & VOICE',
    buildLabel: 'Product Build',
    image: '/assets/images/work/site-sheharyarsiraj.webp',
    imageAlt: 'Live screenshot of sheharyarsiraj.com portfolio website built with React, TypeScript, Vite, and AI-assisted development',
    shortDesc: 'Full personal services website engineered with React, TypeScript, SSG prerendering, AI chatbot, voice bot, interactive tools, and 100+ static pages.',
    tools: ['React 18', 'TypeScript', 'Vite SSG', 'RAG Chatbot', 'Voice AI', 'Schema JSON-LD'],
    featuredOrder: 1,
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'sheharyarsiraj.com AI-Built Portfolio | Sheharyar Siraj',
    metaDescription: 'Live AI-built portfolio website featuring static prerendering, interactive scroll hero, RAG chatbot, voice AI assistant, free tools, and full JSON-LD schema.',
    directAnswer: 'sheharyarsiraj.com is my own production website engineered end to end with AI-assisted development, React 18, TypeScript, Vite static prerendering, a live RAG chatbot, a voice assistant, and automated sitemap/schema generation.',
    problem: 'Generic portfolio templates fail to showcase live AI agents, load slowly on mobile, and miss structured schema needed by Google and AI answer engines.',
    solution: 'I engineered a fast, statically prerendered React site with 100+ SEO pages, dynamic service and work catalogs, an embedded RAG chat and voice assistant, responsive scroll-linked portrait callouts, and automated RSS/sitemap builds.',
    architectureSummary: 'React 18 + TypeScript + Vite SSR prerender pipeline compiling static HTML pages with per-route metadata, canonical URLs, JSON-LD graphs, and lazy-loaded AI chat/voice widgets.',
    highlights: [
      '100+ statically prerendered HTML pages for fast indexing and AI visibility',
      'Scroll-linked responsive hero with orbital callout cards for desktop and mobile',
      'Embedded RAG chatbot and browser voice assistant grounded in real site data',
      'Built-in free developer calculators and ROI tools linked to services',
      'Automated XML sitemap, RSS feed, and schema graph compilation on every build'
    ],
    deliverables: [
      'Full React + TypeScript Static Web Application',
      'SEO, AEO, GEO & JSON-LD Schema Pipeline',
      'Interactive AI Chat & Voice Assistant Integration',
      'Mobile-First Responsive Design System'
    ],
    outcomeNote: 'Honest build note: My own live production site built and maintained using modern AI-assisted development (Claude Code / vibe coding).',
    relatedServiceSlug: 'vibe-coding-engineering',
    relatedServiceLabel: 'Vibe Coding Developer',
    liveUrl: 'https://sheharyarsiraj.com/',
    faqs: [
      {
        question: 'Can you build a fast AI-powered portfolio or agency site like this?',
        answer: 'Yes. I build custom React, Next.js, and WordPress websites with embedded AI chat, voice assistants, and clean static performance.'
      },
      {
        question: 'Why prerender React pages into static HTML?',
        answer: 'Search engines and AI crawlers receive complete HTML, headings, and JSON-LD schema immediately without waiting for heavy client-side JavaScript.'
      },
      {
        question: 'Can you also maintain or upgrade an existing AI-built site?',
        answer: 'Yes. I fix bugs, optimize speed, add SEO schema, and ship reliable updates on Hostinger, Cloudflare Pages, or Vercel.'
      }
    ]
  },
  {
    slug: 'gulfcalc-gcc-calculators',
    category: 'ai-websites',
    title: 'GulfCalc: GCC Statutory & Financial Calculation Platform',
    shortTitle: 'GulfCalc',
    badge: 'CLOUDFLARE PAGES • 6 GCC NATIONS',
    buildLabel: 'Product Build',
    image: '/assets/images/work/site-gulfcalc.webp',
    imageAlt: 'Live screenshot of GulfCalc GCC statutory and financial calculators website at gulfcalc.tech',
    shortDesc: 'Client-side statutory and financial calculation platform covering UAE, Saudi Arabia, Kuwait, Qatar, Oman, and Bahrain with zero server logging.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Cloudflare Pages', 'Bilingual EN/AR', 'JSON-LD'],
    featuredOrder: 2,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'FinanceApplication',
    metaTitle: 'GulfCalc GCC Calculator Platform | Sheharyar Siraj',
    metaDescription: 'Live AI-built web platform: GulfCalc delivers instant client-side labour, gratuity, tax, and remittance calculators across 6 GCC countries.',
    directAnswer: 'GulfCalc (gulfcalc.tech) is a live, zero-logging statutory and financial calculation website built for the 6 GCC countries, delivering instant in-browser gratuity, tax, and labour law calculations in English and Arabic.',
    problem: 'Expats and HR teams across the Gulf often rely on outdated blog formulas or ad-heavy sites that ask for personal data just to estimate end-of-service gratuity.',
    solution: 'I engineered a fast, client-side Cloudflare Pages platform grouping verified statutory calculators across UAE, Saudi Arabia, Kuwait, Qatar, Oman, and Bahrain with instant side-by-side comparison matrices.',
    architectureSummary: 'Static edge-hosted HTML/CSS/JS site executing all statutory formulas client-side with zero PII collection, bilingual English/Arabic routes, llms.txt, and structured sitemap coverage.',
    highlights: [
      'Covers statutory labour and financial formulas for all 6 GCC nations',
      'Interactive cross-border side-by-side end-of-service accrual matrix',
      'Bilingual English and Arabic navigation and clean mobile readability',
      '100% client-side formula execution with zero personal data retention',
      'Edge deployed on Cloudflare Pages with llms.txt and XML sitemap'
    ],
    deliverables: [
      'Multi-Country Statutory Calculator Web Platform',
      'Interactive Comparison Matrix UI',
      'Bilingual Route Structure (EN / AR)',
      'Cloudflare Pages Deployment & Technical Schema'
    ],
    outcomeNote: 'Honest build note: Independent live Product Build hosted at gulfcalc.tech. Screenshot captured directly from the live production site.',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    liveUrl: 'https://gulfcalc.tech/',
    faqs: [
      {
        question: 'Can you build niche calculator websites for my industry or region?',
        answer: 'Yes. Custom calculator suites drive strong repeat visits and lead captures for finance, real estate, HR, and construction businesses.'
      },
      {
        question: 'Does GulfCalc store users salary inputs on a server?',
        answer: 'No. Every calculation executes strictly inside the visitors browser.'
      },
      {
        question: 'Can calculator tools embed inside WordPress as well?',
        answer: 'Yes. Client-side calculators embed smoothly into WordPress pages or run standalone on Cloudflare Pages.'
      }
    ]
  },
  {
    slug: 'tenantnotice-legal-engines',
    category: 'ai-websites',
    title: 'TenantNotice: US, UK & Canada Statutory Notice Generator',
    shortTitle: 'TenantNotice',
    badge: 'LEGAL TECH • US / UK / CANADA',
    buildLabel: 'Product Build',
    image: '/assets/images/work/site-tenantnotice.webp',
    imageAlt: 'Live screenshot of TenantNotice statutory tenant and landlord notice builder at tenantnotice.online',
    shortDesc: 'Client-side statutory tenancy notice builder and legal guidance engine isolated across US state codes, UK Renters Rights, and Canada provincial rules.',
    tools: ['HTML/CSS/JS', 'Tailwind CSS', 'Cloudflare Pages', 'Client-Side PDF', 'Multi-Country'],
    featuredOrder: 3,
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    metaTitle: 'TenantNotice Notice Builder Site | Sheharyar Siraj',
    metaDescription: 'Live AI-built web app: TenantNotice compiles print-ready US, UK, and Canada tenancy notices client-side with zero personal data retention.',
    directAnswer: 'TenantNotice (tenantnotice.online) is a live browser-side legal notice compiler supporting US state codes, the UK Renters Rights Act, and Canadian provincial tenancy portals with strict jurisdictional isolation.',
    problem: 'Landlords and tenants often download generic outdated notice templates that mix US and UK legal clauses or require sign-ups to store private addresses.',
    solution: 'I built a multi-jurisdiction portal on Cloudflare Pages with instant search filters, separate US/UK/Canada statutory engines, cure-window math, and print-ready document compilation entirely inside the browser.',
    architectureSummary: 'Static multi-portal frontend organized by jurisdiction (/us/, /uk/, /canada/) using Tailwind CSS, instant search filtering, zero-retention client-side generation, and llms.txt discovery.',
    highlights: [
      'Strict portal separation for United States, United Kingdom, and Canada',
      'Instant search filter across states, provinces, and statutory acts',
      'Print-ready notice builder running 100% locally in the browser',
      'Zero personal data saved or transmitted to external databases',
      'Clean technical documentation, sitemap, and AI-discovery files'
    ],
    deliverables: [
      'Multi-Jurisdiction Web App & Search UI',
      'Client-Side Notice Builder & Print Layout',
      'US / UK / Canada Content Architecture',
      'Cloudflare Pages Hosting Setup'
    ],
    outcomeNote: 'Honest build note: Independent live Product Build hosted at tenantnotice.online. Screenshot captured directly from the live production site.',
    relatedServiceSlug: 'ai-product-engineering',
    relatedServiceLabel: 'AI Product Engineering & MVPs',
    liveUrl: 'https://tenantnotice.online/',
    faqs: [
      {
        question: 'Can you build client-side document or contract generators for my firm?',
        answer: 'Yes. Proposals, checklists, intake forms, and compliance notices can all compile safely right inside the browser.'
      },
      {
        question: 'Why run document builders client-side?',
        answer: 'Visitors keep sensitive names, addresses, and amounts private while enjoying instant response speeds and low hosting cost.'
      },
      {
        question: 'Does TenantNotice support mobile layouts?',
        answer: 'Yes. Every portal, search bar, and print view is mobile-responsive.'
      }
    ]
  },
  {
    slug: 'aio-calculator-suite',
    category: 'ai-websites',
    title: 'AIO Calculator: 100+ Free Online Calculators Web Suite',
    shortTitle: 'AIO Calculator',
    badge: 'ASTRO • 100+ TOOLS • STATIC',
    buildLabel: 'Product Build',
    image: '/assets/images/work/site-aio-calculator.webp',
    imageAlt: 'Live screenshot of AIO Calculator all-in-one free online calculators suite at aio-calculator.com',
    shortDesc: 'Astro-powered static calculator platform offering instant finance, health, math, unit conversion, and everyday productivity tools with fast search.',
    tools: ['Astro', 'Static HTML', 'JavaScript', 'Responsive CSS', 'Math Verification'],
    publishPage: true,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'UtilitiesApplication',
    metaTitle: 'AIO Calculator 100+ Tools Suite | Sheharyar Siraj',
    metaDescription: 'Live AI-built web suite: AIO Calculator rebuild using Astro static generation with 100+ verified finance, health, math, and productivity calculators.',
    directAnswer: 'AIO Calculator (aio-calculator.com) is an Astro-built static web suite offering fast, verified calculators across finance, fitness, math, and everyday productivity with instant client-side search and zero paywalls.',
    problem: 'Utility calculator websites often drown users in popups, slow scripts, and broken mobile inputs that make quick answers frustrating.',
    solution: 'I rebuilt the platform using Astro static HTML generation, responsive mobile-first layouts, keyboard-accessible tool search, and automated URL/math verification scripts.',
    architectureSummary: 'Astro static site generating clean per-tool routes backed by modular formula verification tests, zero-tracker client-side calculations, and structured XML sitemaps.',
    highlights: [
      'Clean searchable directory organizing finance, health, math, and daily tools',
      'Instant keyboard search bar with popular quick-jump pills',
      'Automated Node verification suites auditing URL parity and formula accuracy',
      'Zero paywalls, zero server tracking, and instant mobile loading',
      'Static Astro output keeping hosting fast and reliable'
    ],
    deliverables: [
      'Astro Multi-Tool Web Platform',
      'Instant Client-Side Search & Categorization',
      'Automated Math & URL Audit Scripts',
      'Responsive Static Deployment'
    ],
    outcomeNote: 'Honest build note: Independent live Product Build hosted at aio-calculator.com. Screenshot captured directly from the live production site.',
    relatedServiceSlug: 'vibe-coding-engineering',
    relatedServiceLabel: 'Vibe Coding Developer',
    liveUrl: 'https://aio-calculator.com/',
    faqs: [
      {
        question: 'Why choose Astro for a multi-tool website?',
        answer: 'Astro ships clean static HTML with minimal JavaScript, making 50 to 100+ tool pages load fast on both mobile and desktop.'
      },
      {
        question: 'Can you migrate an older WordPress tools site to Astro or React?',
        answer: 'Yes. Full URL parity redirects and automated verification keep existing traffic intact during migration.'
      },
      {
        question: 'Do you test calculation formulas automatically?',
        answer: 'Yes. Custom verification scripts check worked examples against code outputs before deployment.'
      }
    ]
  },
  {
    slug: 'strata-build-3d-showcase',
    category: 'ai-websites',
    title: 'Strata Build: Interactive 3D Construction Showcase Website',
    shortTitle: 'Strata Build 3D',
    badge: 'THREE.JS • VITE • TYPESCRIPT',
    buildLabel: 'Portfolio Build',
    image: '/assets/images/work/site-strata-build.webp',
    imageAlt: 'Live screenshot of Strata Build interactive 3D architectural construction showcase website',
    shortDesc: 'Scroll-driven 6-stage hillside construction showcase featuring raw-vs-finished comparison slider, interactive 3D Three.js twin, and project dossiers.',
    tools: ['Vite', 'TypeScript', 'Three.js', 'GLSL Shaders', 'GitHub Pages'],
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'Strata Build 3D Showcase Website | Sheharyar Siraj',
    metaDescription: 'Live AI-built showcase: interactive 3D construction website using Vite, TypeScript, Three.js, scroll-driven build phases, and split comparison slider.',
    directAnswer: 'Strata Build is an interactive 3D architectural showcase built with Vite, TypeScript, and Three.js that walks visitors through 6 hillside construction phases from raw land to finished residence.',
    problem: 'Luxury builders and developers struggle to help buyers visualize raw land turning into a finished home using static PDF brochures alone.',
    solution: 'I created an editorial scroll-driven web experience pairing a 6-stage photographic build timeline, draggable raw-vs-finished slider, interactive 360-degree 3D twin, and structured inquiry specs.',
    architectureSummary: 'Vite + TypeScript frontend incorporating Three.js OrbitControls, custom GLSL sky/water shaders, Golden Hour vs Dusk lighting toggles, and GitHub Pages automated CI deployment.',
    highlights: [
      'Scroll-driven 6-stage construction sequence from raw land to handover',
      'Draggable before/after comparison slider across limestone ridge and finished house',
      'Interactive 360-degree Three.js 3D twin with Golden Hour and Dusk lighting',
      'Clean architectural typography with progress indicator and dossier slide-overs',
      'Responsive inquiry form and material specification schedule'
    ],
    deliverables: [
      'Scroll-Driven Architectural Showcase Site',
      'Interactive Three.js 3D Model Viewer',
      'Before/After Split Comparison Component',
      'Automated GitHub Pages Deployment'
    ],
    outcomeNote: 'Honest build note: Independent live Portfolio Build demonstrating modern AI-assisted frontend and Three.js interactive web design.',
    relatedServiceSlug: 'vibe-coding-engineering',
    relatedServiceLabel: 'Vibe Coding Developer',
    liveUrl: 'https://sheharyar-ans.github.io/strata-build/',
    githubUrl: 'https://github.com/Sheharyar-ans/strata-build',
    faqs: [
      {
        question: 'Can you build scroll-driven or 3D showcase pages for real estate or products?',
        answer: 'Yes. Interactive hero sequences and lightweight 3D showcases work well for developers, architects, and flagship product launches.'
      },
      {
        question: 'Does the site work smoothly on regular laptops?',
        answer: 'Yes. Careful asset compression and selective shader use keep interactions smooth across standard devices.'
      },
      {
        question: 'Can I view the live demo right now?',
        answer: 'Yes. Use the View live website button above to explore the scroll timeline and 3D model.'
      }
    ]
  },
  {
    slug: 'lumiere-dental-studio-demo',
    category: 'ai-websites',
    title: 'Lumiere Dental Studio: Luxury AI-Built Clinic Website Concept',
    shortTitle: 'Lumiere Dental Studio',
    badge: 'CINEMATIC UI • DENTAL • BOOKING',
    buildLabel: 'Sample build',
    image: '/assets/images/work/site-lumiere-dental.webp',
    imageAlt: 'Live screenshot of Lumiere Dental Studio luxury dental clinic website concept',
    shortDesc: 'Editorial dental clinic concept built with AI-assisted design combining full-bleed warm arrival visuals, clear treatment hierarchy, and booking CTAs.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Editorial UI', 'Booking Funnel'],
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'Lumiere Dental Clinic Web Concept | Sheharyar Siraj',
    metaDescription: 'Live Sample build: luxury dental clinic website concept designed with clear booking buttons, warm editorial typography, and AI-assisted frontend code.',
    directAnswer: 'Lumiere Dental Studio is a live speculative Sample build demonstrating how a modern dental practice website combines calm editorial visuals with unmistakable appointment booking actions.',
    problem: 'Many clinic websites look cluttered and outdated, burying the Book an Appointment button behind complex menus and failing to build patient trust in the first three seconds.',
    solution: 'I designed and built a clean arrival experience leading with warm studio photography, clear serif/sans hierarchy, prominent booking CTAs, and straightforward treatment exploration.',
    architectureSummary: 'Lightweight static HTML/CSS/JS frontend hosted on GitHub Pages, ready to adapt directly into WordPress, Elementor, React, or connect to an AI dental voice receptionist.',
    highlights: [
      'Full-bleed editorial arrival hero pairing calm luxury aesthetic with clear CTAs',
      'Dual Book an Appointment and Explore Our Clinic conversion paths',
      'Clean top navigation focused on Story, Treatments, Dentist, Tech, and Contact',
      'Ready to pair directly with Vapi/Twilio dental voice receptionist booking',
      'Clearly labeled Sample build created for portfolio demonstration'
    ],
    deliverables: [
      'Custom Luxury Dental Clinic Frontend',
      'Responsive Booking-Focused Layout',
      'WordPress or React Conversion Readiness',
      'AI Receptionist & WhatsApp Funnel Compatibility'
    ],
    outcomeNote: 'Honest build note: Speculative Sample build hosted live on GitHub Pages to showcase clinic web design quality. Not a paid client claim.',
    relatedServiceSlug: 'ai-voice-agents',
    relatedServiceLabel: 'AI Receptionist (Voice)',
    liveUrl: 'https://sheharyar-ans.github.io/dental-clinic-demo/',
    githubUrl: 'https://github.com/Sheharyar-ans/dental-clinic-demo',
    faqs: [
      {
        question: 'Can you connect this dental site directly to an AI voice receptionist?',
        answer: 'Yes. Online booking forms and clinic phone numbers can route seamlessly into a Vapi/Twilio AI receptionist and WhatsApp reminder flow.'
      },
      {
        question: 'Can you customize it in WordPress for my clinic?',
        answer: 'Yes. The layout adapts cleanly to WordPress/Elementor or stays lightweight static HTML.'
      },
      {
        question: 'Is this a real client clinic?',
        answer: 'No. It is honestly labeled Sample build created to demonstrate design and frontend quality.'
      }
    ]
  },
  // 4 Curated WordPress / WooCommerce Picks featured inside AI-Powered Websites
  ...WORDPRESS_PROJECTS.filter((w) =>
    ['usa-01-beauty-elite', 'ae-01-royal-fitout', 'uk-06-ls-legal-solicitors', 'ca-01-lismont-cpa'].includes(w.id)
  ).map((w, idx) => {
    const title = cleanText(w.title);
    const shortDesc = cleanText(w.shortDesc);
    return {
      slug: `ai-${w.id}`,
      category: 'ai-websites' as WorkCategorySlug,
      title,
      shortTitle: title.split(',')[0].trim(),
      badge: `${cleanText(w.badge)} • WP / AI`,
      buildLabel: (w.isSample ? 'Sample build' : 'Website Build') as BuildLabel,
      image: w.image,
      imageAlt: `${title} website showcase featured in AI-powered websites`,
      shortDesc,
      tools: ['WordPress', 'AI-Assisted Build', ...w.tags.slice(0, 3)],
      featuredOrder: idx + 10,
      publishPage: false,
      schemaType: 'CreativeWork' as const,
      metaTitle: `${title.slice(0, 42)} | Sheharyar Siraj`,
      metaDescription: shortDesc.slice(0, 152),
      directAnswer: `${title} showcases a fast, mobile-first business website ready for AI chatbot, WhatsApp, and n8n lead-capture automation.`,
      problem: 'Service businesses lose mobile leads when pages load slowly, lack visual polish, or bury booking and contact options.',
      solution: cleanText(w.fullDesc),
      architectureSummary: cleanText(w.metrics.architecture),
      highlights: w.features.map(cleanText),
      deliverables: w.deliverables.map(cleanText),
      outcomeNote: 'Honest build note: Curated WordPress website build cross-featured under AI-Powered Websites for its speed, clarity, and AI automation readiness.',
      relatedServiceSlug: 'custom-wordpress-development',
      relatedServiceLabel: 'Custom WordPress Developer',
      faqs: []
    };
  }),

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

  // ================= WORDPRESS & WOOCOMMERCE (3 new WooCommerce sample builds + deduplicated WP gallery) =================
  {
    slug: 'woo-dubai-oud-house',
    category: 'websites',
    title: 'Al-Malik Oud House: Dubai Luxury Oud WooCommerce Store (Sample Build)',
    shortTitle: 'Al-Malik Oud Dubai',
    badge: 'WOOCOMMERCE • DUBAI • LUXURY OUD',
    buildLabel: 'Sample build',
    image: '/assets/images/work/woo-dubai-oud-house.webp',
    imageAlt: 'Full-page WooCommerce storefront design for Al-Malik Oud House in Dubai featuring scent note pyramids, 2ml sample vial toggle, and Tabby/Tamara checkout',
    shortDesc: 'Full-page WooCommerce luxury fragrance concept for Dubai featuring bilingual EN/AR RTL UX, note pyramids, longevity meters, 2ml try-first vials, and Tabby/Tamara BNPL cues.',
    tools: ['WooCommerce', 'WordPress', 'EN/AR RTL', 'Tabby / Tamara', 'WhatsApp Sync'],
    featuredOrder: 1,
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'Dubai Oud WooCommerce Store Sample | Sheharyar Siraj',
    metaDescription: 'Sample build: full-page WooCommerce concept for a Dubai luxury oud store with scent note pyramids, 2ml sample vial flow, RTL layout, and BNPL checkout.',
    directAnswer: 'Al-Malik Oud House is a speculative WooCommerce Sample build designed after analyzing luxury Arabian fragrance UX gaps in Dubai, combining note pyramids, try-first 2ml sample vials, gifting add-ons, bilingual RTL layout, and Tabby/Tamara payment cues.',
    problem: 'Luxury oud shoppers hesitate to spend AED 500+ online because they cannot smell the fragrance through a screen, and generic e-commerce templates ignore Arabic RTL reading habits, gifting wraps, and local BNPL options.',
    solution: 'I designed a complete WooCommerce storefront concept featuring a dark volcanic gold identity, visual Top/Heart/Base note pyramid, longevity and sillage bars, bottle-size pricing pills, engraved gift-box option, and same-day Dubai delivery cues.',
    architectureSummary: 'WooCommerce store structure built for bilingual EN/AR RTL switching, custom product tabs for note pyramids and intensity metrics, gift-wrap checkout fields, Apple Pay / Tabby / Tamara gateways, and n8n WhatsApp order updates.',
    highlights: [
      '2ml Try-First discovery vial paired with every full bottle to remove blind-buy risk',
      'Visual Top, Heart, and Base note pyramid plus longevity and projection meters',
      'Bottle-size selector pills (3ml Tola, 50ml, 100ml) replacing clunky dropdowns',
      'Gift box, brass nameplate engraving, and same-day Dubai delivery messaging',
      'Arabic and English RTL-ready navigation with Tabby, Tamara, and Apple Pay checkout cues'
    ],
    deliverables: [
      'Full-Page WooCommerce Storefront UI Design',
      'Sensory Product Page UX Structure',
      'Bilingual RTL & Multi-Currency Layout Spec',
      'Checkout, Gifting & WhatsApp Concierge Flow'
    ],
    outcomeNote: 'Honest build note: Speculative Sample build created after researching luxury Dubai oud store UX patterns. Not a paid client store.',
    relatedServiceSlug: 'woocommerce-systems-architecture',
    relatedServiceLabel: 'WooCommerce Developer',
    faqs: [
      {
        question: 'Can you build a live WooCommerce oud or perfume store like this in Dubai?',
        answer: 'Yes. I build custom WooCommerce stores with EN/AR RTL layouts, sample-vial add-ons, gift options, and local UAE payment gateways.'
      },
      {
        question: 'Can Tabby, Tamara, and Apple Pay connect to WooCommerce?',
        answer: 'Yes. Approved UAE merchant accounts integrate cleanly via official WooCommerce plugins.'
      },
      {
        question: 'Is Al-Malik Oud House a real client?',
        answer: 'No. It is clearly labeled Sample build to demonstrate WooCommerce design and conversion structure.'
      }
    ]
  },
  {
    slug: 'woo-uk-coffee-roasters',
    category: 'websites',
    title: 'Thames & Ember: UK Specialty Coffee Subscription Store (Sample Build)',
    shortTitle: 'Thames & Ember Coffee',
    badge: 'WOOCOMMERCE • UK • SUBSCRIPTIONS',
    buildLabel: 'Sample build',
    image: '/assets/images/work/woo-uk-coffee-roasters.webp',
    imageAlt: 'Full-page WooCommerce subscription storefront for Thames & Ember UK specialty coffee roasters featuring Subscribe & Save toggle and grind selectors',
    shortDesc: 'Full-page UK specialty coffee WooCommerce concept with One-Time vs Subscribe & Save 15% toggle, inline grind and bag-size swatches, flavor filters, and skip/pause portal UX.',
    tools: ['WooCommerce', 'Subscriptions', 'Stripe UK', 'Flavor Filters', 'WordPress'],
    featuredOrder: 2,
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'UK Coffee WooCommerce Store Sample | Sheharyar Siraj',
    metaDescription: 'Sample build: full-page WooCommerce coffee subscription concept with Subscribe & Save toggle, grind selectors, flavor filters, and Royal Mail shipping cues.',
    directAnswer: 'Thames & Ember Roasters is a speculative WooCommerce Sample build crafted for UK specialty coffee roasters, replacing clunky subscription dropdowns with segmented One-Time vs Subscribe & Save toggles, inline grind swatches, and self-service skip/pause messaging.',
    problem: 'Specialty coffee buyers drop off when grind types, bag weights, and delivery frequencies hide inside confusing dropdown menus or when recurring plans feel hard to pause.',
    solution: 'I created a warm London-roastery WooCommerce storefront putting an interactive Subscribe & Save 15% configurator, grind/bag/frequency pills, flavor-profile filters, and Royal Mail Tracked 48 trust cues front and center.',
    architectureSummary: 'WooCommerce Subscriptions structure with tokenized Stripe/PayPal/Apple Pay billing, inline variation swatches, 3-day pre-roast reminder emails, and a friction-free My Account skip/pause/swap portal.',
    highlights: [
      'One-Time vs Subscribe & Save 15% segmented pricing toggle right above the fold',
      'Inline Grind Type (Whole Bean, Espresso, Filter, Cafetiere, AeroPress) and Bag Size pills',
      'Delivery frequency selector (Weekly, Every 2 Weeks, Monthly) with live price display',
      '3-day renewal alert and self-service pause/skip portal to cut subscription churn',
      'Flavour-profile origin filters and Free Royal Mail Tracked 48 UK trust bar'
    ],
    deliverables: [
      'Full-Page WooCommerce Subscription Storefront UI',
      'Interactive Subscribe & Save Configurator Layout',
      'Origin & Flavour Filter Grid Design',
      'Self-Service Customer Portal Spec'
    ],
    outcomeNote: 'Honest build note: Speculative Sample build created after researching UK specialty coffee WooCommerce UX patterns. Not a paid client store.',
    relatedServiceSlug: 'woocommerce-systems-architecture',
    relatedServiceLabel: 'WooCommerce Developer',
    faqs: [
      {
        question: 'Can subscribers pause, skip, or swap beans themselves in WooCommerce?',
        answer: 'Yes. Using WooCommerce Subscriptions with a tailored My Account view, customers manage deliveries in one click.'
      },
      {
        question: 'Does this support Stripe UK, PayPal, and Apple Pay?',
        answer: 'Yes. All three support tokenized recurring subscription payments in GBP.'
      },
      {
        question: 'Can you add a coffee quiz that builds a tasting box?',
        answer: 'Yes. A guided quiz can recommend matching origins and add the right grind directly to the cart.'
      }
    ]
  },
  {
    slug: 'woo-us-botanical-skincare',
    category: 'websites',
    title: 'Verdant Botanics: US Clean Skincare WooCommerce Store (Sample Build)',
    shortTitle: 'Verdant Botanics US',
    badge: 'WOOCOMMERCE • US • CLEAN SKINCARE',
    buildLabel: 'Sample build',
    image: '/assets/images/work/woo-us-botanical-skincare.webp',
    imageAlt: 'Full-page WooCommerce storefront for Verdant Botanics US organic skincare featuring routine quiz, INCI ingredient tags, and replenishment savings',
    shortDesc: 'Full-page US organic botanical skincare WooCommerce concept featuring ingredient transparency, routine-builder quiz, Subscribe & Save replenishment, and Klarna/Afterpay cues.',
    tools: ['WooCommerce', 'WordPress', 'Routine Quiz', 'Subscriptions', 'Klarna / Stripe'],
    featuredOrder: 3,
    publishPage: true,
    schemaType: 'CreativeWork',
    metaTitle: 'US Skincare WooCommerce Store Sample | Sheharyar Siraj',
    metaDescription: 'Sample build: full-page WooCommerce organic skincare concept with INCI ingredient tags, routine quiz, replenishment subscriptions, and US express checkout.',
    directAnswer: 'Verdant Botanics is a speculative WooCommerce Sample build modeled on US clean botanical skincare conversion needs, highlighting transparent INCI ingredients, USDA/vegan trust badges, a 45-second routine quiz, and 30/60-day replenishment savings.',
    problem: 'US skincare shoppers rarely buy unfamiliar serums without clear ingredient proof, skin-type guidance, and easy refill savings, which leads to high bounce rates and low repeat orders.',
    solution: 'I designed a calm sage-and-travertine WooCommerce storefront integrating a free-from trust bar, ingredient callouts right on product cards, a skin-concern routine quiz bundle module, and express US checkout cues.',
    architectureSummary: 'WooCommerce store setup pairing custom product attribute tabs for INCI lists, bundle discounts from quiz outputs, 30/60-day replenishment subscriptions, and Stripe/Apple Pay/Klarna/Afterpay gateways.',
    highlights: [
      'Clean beauty trust bar highlighting USDA Organic, Cruelty-Free, Paraben-Free, and Vegan tags',
      'Active botanical ingredient callouts shown directly beneath every product title',
      'Interactive 3-step Routine Quiz module pairing cleansers, serums, and creams into bundles',
      'One-time vs Subscribe & Save 15% pricing right inside the product grid',
      'Free US shipping over $50 bar paired with Klarna, Afterpay, and Apple Pay checkout cues'
    ],
    deliverables: [
      'Full-Page Clean Skincare WooCommerce UI',
      'INCI Transparency & Product Grid Structure',
      'Skin-Concern Routine Quiz Bundle Concept',
      'Express US Checkout & Refill Flow Spec'
    ],
    outcomeNote: 'Honest build note: Speculative Sample build created after researching US clean botanical skincare WooCommerce patterns. Not a paid client store.',
    relatedServiceSlug: 'woocommerce-systems-architecture',
    relatedServiceLabel: 'WooCommerce Developer',
    faqs: [
      {
        question: 'Can you connect automated refill reminder emails to a skincare store?',
        answer: 'Yes. WooCommerce orders sync cleanly with Klaviyo, Brevo, or n8n to remind shoppers before their serum runs out.'
      },
      {
        question: 'Can you add a real skin-type quiz that auto-adds products to cart?',
        answer: 'Yes. Custom interactive quizzes can recommend routines and add a discounted 3-step bundle in one click.'
      },
      {
        question: 'Is Verdant Botanics a real client?',
        answer: 'No. It is honestly labeled Sample build created for portfolio showcase.'
      }
    ]
  },
  ...WORDPRESS_PROJECTS.filter(
    (w) =>
      ![
        'usa-01-beauty-elite',
        'ae-01-royal-fitout',
        'uk-06-ls-legal-solicitors',
        'ca-01-lismont-cpa',
      ].includes(w.id)
  ).map((w, idx) => {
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
      featuredOrder: idx + 10,
      publishPage: false,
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
