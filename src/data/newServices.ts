import { SubServiceData } from './taxonomyData';
import type { OptimizedServiceExtra } from './optimizedServices';

export const NEW_SERVICE_EXTRAS: Record<string, OptimizedServiceExtra> = {
  'ai-product-engineering': {
    primaryKeyword: 'AI product engineer for startup MVP',
    secondaryKeywords: [
      'build AI SaaS MVP with AI',
      'Claude Code developer for hire',
      'vibe coded website fix and launch',
      'Lovable to WordPress',
    ],
    toolLink: { label: 'WordPress Plugin Boilerplate Generator', to: '/tools/wordpress-plugin-boilerplate-generator/' },
    blogLink: { label: 'Hire an AI agent developer for small business', to: '/blog/hire-ai-agent-developer-for-small-business/' },
    blogLinks: [
      { label: 'Hire an AI agent developer for small business', to: '/blog/hire-ai-agent-developer-for-small-business/' },
      { label: 'How much does a WordPress website cost in 2027', to: '/blog/how-much-does-a-wordpress-website-cost-in-2027/' },
    ],
    showcaseType: 'wordpress',
    whoItIsFor: 'Founders, startups, and agencies who want to build an AI SaaS MVP fast or rescue and launch a vibe coded web app.',
    deliverables: [
      'Full-stack AI SaaS MVP built with React, TypeScript, Python, and LLM APIs',
      'Vibe coding workflows using Claude Code with clean code reviews and security checks',
      'Fix and launch stalled prototypes from Lovable, Cursor, Bolt, or v0',
      'Lovable to WordPress conversion when teams need easy visual content editing',
      'User login, SQL database schema, API endpoints, webhooks, and live deployment',
    ],
  },
  'mcp-server-development': {
    primaryKeyword: 'custom MCP server development',
    secondaryKeywords: [
      'AI integration services',
      'connect APIs to Claude',
      'connect databases to ChatGPT',
    ],
    toolLink: { label: 'Webhook Payload Tester', to: '/tools/webhook-payload-tester/' },
    blogLink: { label: 'Production MCP servers for agentic AI', to: '/blog/production-model-context-protocol-mcp-servers-agentic-ai-architecture/' },
    blogLinks: [
      { label: 'Production MCP servers for agentic AI', to: '/blog/production-model-context-protocol-mcp-servers-agentic-ai-architecture/' },
      { label: 'MCP-enabled voice AI telephony architecture', to: '/blog/mcp-enabled-voice-ai-telephony-agent-architecture/' },
    ],
    showcaseType: 'none',
    whoItIsFor: 'Product teams, SaaS companies, and agencies connecting internal APIs, CRMs, and SQL databases securely to Claude or ChatGPT.',
    deliverables: [
      'Custom Model Context Protocol (MCP) server in TypeScript or Python',
      'Strict JSON Schema tool definitions for CRM, SQL, WordPress, and internal APIs',
      'Role-based access controls, API key protection, and read/write safety gates',
      'Integration testing inside Claude Desktop, Claude Code, and agent runtimes',
      'Deployment notes, request logs, and full repository ownership',
    ],
  },
  'whatsapp-automation': {
    primaryKeyword: 'WhatsApp AI automation for clinics',
    secondaryKeywords: [
      'WhatsApp chatbot for real estate leads',
      'WhatsApp appointment booking automation',
      'WhatsApp follow-up automation',
    ],
    toolLink: { label: 'n8n Error Handler Generator', to: '/tools/n8n-error-handler-generator/' },
    blogLink: { label: 'WhatsApp AI chatbot for real estate leads', to: '/blog/whatsapp-ai-chatbot-for-real-estate-leads/' },
    blogLinks: [
      { label: 'WhatsApp AI chatbot for real estate leads', to: '/blog/whatsapp-ai-chatbot-for-real-estate-leads/' },
      { label: 'n8n vs Zapier vs Make for lead follow-up', to: '/blog/n8n-vs-zapier-vs-make-for-lead-follow-up/' },
    ],
    showcaseType: 'none',
    whoItIsFor: 'Clinics, dental practices, salons, real estate agencies, and local businesses whose buyers message on WhatsApp first.',
    deliverables: [
      'Official WhatsApp Business API connection paired with n8n or Make.com',
      'Instant AI replies trained on your services, hours, listings, and FAQs',
      'Automated appointment booking, rescheduling, and visit reminder follow-ups',
      'Lead qualification questions synced straight to Google Sheets or your CRM',
      'One-click human handoff so staff can step into live chats anytime',
    ],
  },
  'excel-automation-data-cleaning': {
    primaryKeyword: 'Excel automation and data cleaning',
    secondaryKeywords: [
      'Excel data cleaning',
      'PDF to Excel automation',
      'automated Excel reporting',
    ],
    toolLink: { label: 'RAG Context Token Calculator', to: '/tools/rag-context-token-calculator/' },
    blogLink: { label: 'Excel to Power BI: when to switch', to: '/blog/excel-to-power-bi-when-to-switch/' },
    blogLinks: [
      { label: 'Excel to Power BI: when to switch', to: '/blog/excel-to-power-bi-when-to-switch/' },
      { label: 'Power BI dashboard examples for small business', to: '/blog/power-bi-dashboard-examples-for-small-business/' },
    ],
    showcaseType: 'dashboard',
    whoItIsFor: 'Small businesses, accountants, clinics, and operations teams buried in messy CSVs, PDFs, and repetitive weekly spreadsheets.',
    deliverables: [
      'Excel data cleaning: deduplication, date standardization, and error repair',
      'Automated PDF to Excel and invoice extraction using Python and Power Query',
      'Repeatable weekly and monthly Excel reporting templates with formulas and pivots',
      'Power Query, SQL, and Python scripts that cut manual copy-paste work',
      'Clear handover video showing how your team refreshes reports in one click',
    ],
  },
};

export const NEW_OPTIMIZED_SUB_SERVICES: Record<string, SubServiceData> = {
  'ai-product-engineering': {
    slug: 'ai-product-engineering',
    title: 'AI product engineering and AI SaaS MVPs',
    badge: 'AI PRODUCT ENGINEER • MVPS',
    shortDesc: 'End-to-end AI SaaS MVPs, vibe coding with Claude Code, AI website development, fixing vibe coded apps, and Lovable to WordPress.',
    metaTitle: 'AI Product Engineer & SaaS MVP | Sheharyar Siraj',
    metaDescription: 'AI product engineer for startup MVP builds, Claude Code development, vibe coded website fix and launch, and Lovable to WordPress. Get a free demo.',
    aeoDirectAnswer: 'I am an AI product engineer for startup MVP builds and AI website development. Using React, TypeScript, Python, Claude Code, and vibe coding workflows, I build new AI SaaS MVPs, fix and launch stalled vibe coded apps, and convert Lovable prototypes into clean WordPress sites.',
    keyTakeaways: [
      'Build AI SaaS MVP with AI tooling while keeping production security and clean structure.',
      'Claude Code developer for hire to ship new features or untangle broken prototypes.',
      'Vibe coded website fix and launch covering auth, API keys, forms, databases, and mobile QA.',
      'Lovable to WordPress conversion for teams that want easy ongoing content edits.',
    ],
    specs: [
      { label: 'Core Stack', value: 'React, TypeScript, Python, Node.js, SQL, WordPress' },
      { label: 'AI Dev Tools', value: 'Claude Code, Cursor, Lovable, v0, OpenAI, Claude, Gemini' },
      { label: 'Use Cases', value: 'AI SaaS MVPs, internal AI tools, vibe coded app rescue' },
      { label: 'Delivery Model', value: 'Free demo first, pay on approval, 10-day guarantee' },
    ],
    coreCapabilities: [
      'AI SaaS MVP development from idea to live deployment',
      'Claude Code developer support for rapid structured builds',
      'Vibe coded website fix and launch including security cleanup',
      'Lovable to WordPress rebuilds with clean editable layouts',
    ],
    techStack: ['Claude Code', 'React', 'TypeScript', 'Python', 'SQL', 'WordPress', 'OpenAI', 'Claude'],
    architectureOverview: 'Every build starts with a clear feature list and clean data schema. AI-assisted coding speeds up scaffolding, while manual engineering enforces secure server-side API keys, proper authentication, tested webhooks, and reliable hosting.',
    contentSections: [
      {
        h2Question: 'How do you build an AI SaaS MVP without creating fragile spaghetti code?',
        capsuleAnswer: 'Pair fast AI-assisted drafting with strict modular TypeScript and Python boundaries, version control, server-side key safety, and real user-flow testing before launch.',
        technicalBreakdown: 'Many founders use Lovable or Cursor to generate a strong UI preview, then hit a wall with logins, payments, database rules, or LLM error handling. I step in to wire the backend cleanly so your MVP works reliably for real paying users.',
      },
      {
        h2Question: 'When should you move a Lovable prototype to WordPress?',
        capsuleAnswer: 'When your site is mainly marketing pages, service pages, or a blog that non-technical staff want to edit quickly without prompting an AI editor each time.',
        technicalBreakdown: 'I recreate your approved design faithfully in WordPress with clean responsive spacing, fast media loading, working contact forms, and optional AI chatbot or n8n automation hooks.',
      },
    ],
    comparisonH2: 'Raw vibe-coded prototype vs shipped AI product',
    comparisonCapsule: 'Demo screens attract interest. Reliable logins, secure API routes, and tested forms turn that interest into users.',
    comparisonTitle: 'Unchecked AI Draft vs Shipped AI Product',
    comparisonItems: [
      { feature: 'API keys & auth', standard: 'Keys exposed or broken login checks', engineered: 'Protected server endpoints and verified roles' },
      { feature: 'Data & state', standard: 'Mock data or fragile table rules', engineered: 'Clean SQL schema with validated writes' },
      { feature: 'Launch readiness', standard: 'Breaks on mobile or real traffic', engineered: 'Tested desktop and mobile flows plus 10-day guarantee' },
    ],
    benchmarks: [
      { metric: '5+ years', value: 'Experience', label: 'Web, automation, and AI product delivery' },
      { metric: '1,200+', value: 'WP Projects', label: 'Websites and custom builds shipped' },
      { metric: '10 days', value: 'Guarantee', label: 'Post-launch fix guarantee' },
    ],
    faqH2: 'Frequently asked questions about AI product engineering',
    faqCapsule: 'Clear answers on startup MVPs, Claude Code, Lovable conversions, and repo ownership.',
    faqs: [
      {
        question: 'Can you build an AI SaaS MVP from scratch for a non-technical founder?',
        answer: 'Yes. We agree on the smallest useful feature set first, review a free demo plan, then build and launch the working app inside your own accounts and GitHub repo.',
      },
      {
        question: 'Can you fix and launch a vibe coded app started in Lovable, Bolt, or Cursor?',
        answer: 'Yes. Share the repo or preview link. I inspect what works, fix security and backend issues, hook up real forms and APIs, and deploy a clean live version.',
      },
      {
        question: 'Do you work inside my existing GitHub repository?',
        answer: 'Yes. All changes go directly into your own GitHub repo with clear commit messages so you keep 100% ownership of the code.',
      },
      {
        question: 'Can you convert my Lovable website design to WordPress?',
        answer: 'Yes. I rebuild the approved layout in WordPress so your team can edit text, images, and pages directly without touching code.',
      },
      {
        question: 'Can you add AI chatbots, n8n workflows, or analytics to the MVP?',
        answer: 'Yes. Because I cover product engineering, agentic automation, and data analytics, your app can launch with RAG chat, CRM webhooks, and KPI tracking wired in cleanly.',
      },
    ],
    relatedSlugs: ['vibe-coding-engineering', 'ai-engineering', 'mcp-server-development'],
  },

  'mcp-server-development': {
    slug: 'mcp-server-development',
    title: 'Custom MCP server development',
    badge: 'MODEL CONTEXT PROTOCOL • AI INTEGRATIONS',
    shortDesc: 'Custom MCP servers that safely connect your APIs, CRMs, WordPress sites, and SQL databases to Claude and ChatGPT.',
    metaTitle: 'Custom MCP Server Development | Sheharyar Siraj',
    metaDescription: 'Custom MCP server development and AI integration services. Connect APIs, CRMs, and SQL databases safely to Claude and ChatGPT. Get a free demo.',
    aeoDirectAnswer: 'I deliver custom MCP server development and AI integration services that let Claude, ChatGPT, and autonomous AI agents query your SQL databases, read CRM records, and trigger approved API actions safely using strict schemas and access limits.',
    keyTakeaways: [
      'Custom MCP servers built in TypeScript or Python using official Model Context Protocol specs.',
      'Connects PostgreSQL, MySQL, WordPress REST APIs, n8n webhooks, and internal SaaS tools.',
      'Strict read/write permissions, input validation, and audit logging on every tool call.',
      'Full source code delivered inside your own GitHub repository.',
    ],
    specs: [
      { label: 'Protocols', value: 'Model Context Protocol (MCP), REST APIs, Webhooks' },
      { label: 'Languages', value: 'TypeScript (Node.js), Python, SQL' },
      { label: 'Targets', value: 'Claude Desktop, Claude Code, ChatGPT, LangGraph' },
      { label: 'Delivery Model', value: 'Free demo first, pay on approval, 10-day guarantee' },
    ],
    coreCapabilities: [
      'Custom MCP server development for internal APIs and SaaS platforms',
      'Read-only SQL and Power BI semantic query connectors for AI assistants',
      'Write-action safety gates with schema validation and human confirmation',
      'Token-efficient tool responses so agents stay accurate and fast',
    ],
    techStack: ['MCP', 'TypeScript', 'Python', 'SQL', 'Claude', 'OpenAI', 'LangGraph', 'n8n'],
    architectureOverview: 'Each MCP tool exposes a narrow, documented JSON Schema contract backed by authenticated server-side handlers. Credentials never leak to the model, dangerous writes require approval rules, and every call is logged.',
    contentSections: [
      {
        h2Question: 'What does a custom MCP server unlock for your business?',
        capsuleAnswer: 'Instead of copying CSVs or API results into chat windows, your team can ask Claude or an AI agent to fetch live CRM records, check order status, or query SQL metrics directly.',
        technicalBreakdown: 'MCP gives AI assistants a clean, standardized toolbox. Once built, the same server can power internal staff chats, Claude Code workflows, voice agents, and automated n8n pipelines.',
      },
      {
        h2Question: 'How do you keep databases and APIs safe when connected via MCP?',
        capsuleAnswer: 'Start with read-only database roles, parameterized SQL queries, strict row limits, protected server tokens, and separate approval steps for any update or delete action.',
        technicalBreakdown: 'I validate every tool input against strict schemas so a malformed LLM argument cannot break production tables or leak another customer record.',
      },
    ],
    comparisonH2: 'Manual copy-paste AI vs connected MCP server',
    comparisonCapsule: 'Standardized tool contracts turn chat models into reliable operational assistants across your real software stack.',
    comparisonTitle: 'Copy-Paste Prompts vs Custom MCP Integration',
    comparisonItems: [
      { feature: 'Data freshness', standard: 'Static pasted files go stale fast', engineered: 'Live reads from SQL, CRM, and WordPress APIs' },
      { feature: 'Security', standard: 'Sensitive exports dropped in chat', engineered: 'Scoped tokens, read-only roles, and audit logs' },
      { feature: 'Reusability', standard: 'One-off prompt tricks', engineered: 'Shared tool server usable across Claude, agents, and n8n' },
    ],
    benchmarks: [
      { metric: '20', value: 'n8n Projects', label: 'API and webhook automation experience' },
      { metric: '5+ years', value: 'Experience', label: 'Backend, SQL, and web integration work' },
      { metric: '10 days', value: 'Guarantee', label: 'Post-launch fix guarantee' },
    ],
    faqH2: 'Frequently asked questions about custom MCP servers',
    faqCapsule: 'Practical answers on MCP security, Claude/ChatGPT compatibility, SQL safety, and ownership.',
    faqs: [
      {
        question: 'Can you connect our PostgreSQL or MySQL database to Claude safely?',
        answer: 'Yes. I expose narrow, parameterized read-only query tools with row limits and role-scoped credentials so AI assistants can answer questions without risking writes or full table dumps.',
      },
      {
        question: 'Will the MCP server work with both Claude and custom LangGraph agents?',
        answer: 'Yes. Because MCP follows an open protocol, your tools can run inside Claude Desktop, Claude Code, and custom Python or TypeScript agent runtimes.',
      },
      {
        question: 'Can an MCP server trigger n8n workflows or WordPress updates?',
        answer: 'Yes. Tools can call authenticated webhooks in n8n or WordPress REST endpoints, with optional confirmation steps before publishing or sending messages.',
      },
      {
        question: 'Do we keep full ownership of the MCP server code?',
        answer: 'Yes. The complete repository, environment docs, and deployment scripts belong 100% to your company.',
      },
    ],
    relatedSlugs: ['ai-engineering', 'agentic-ai-applications', 'workflow-automation-n8n'],
  },

  'whatsapp-automation': {
    slug: 'whatsapp-automation',
    title: 'WhatsApp automation and AI chatbots',
    badge: 'WHATSAPP BUSINESS API • N8N',
    shortDesc: 'WhatsApp AI automation for clinics, salons, and real estate leads: instant replies, appointment booking, and follow-ups.',
    metaTitle: 'WhatsApp AI Automation & Chatbots | Sheharyar Siraj',
    metaDescription: 'WhatsApp AI automation for clinics and WhatsApp chatbot for real estate leads. Instant replies, booking, and n8n follow-ups. Get a free demo.',
    aeoDirectAnswer: 'I build WhatsApp AI automation using the official WhatsApp Business API, n8n, Make.com, and grounded RAG knowledge bases. Clinics, salons, and real estate teams get instant replies, automated appointment booking, CRM lead capture, and scheduled follow-ups.',
    keyTakeaways: [
      'Built on the official WhatsApp Business API for reliable delivery.',
      'Tailored for clinic appointment booking, dental inquiries, and real estate lead qualification.',
      'Syncs chats, names, dates, and budgets straight into your CRM or Google Sheets.',
      'Clean human handoff whenever a lead needs personal attention.',
    ],
    specs: [
      { label: 'Channels', value: 'WhatsApp Business API, Web Forms, CRM' },
      { label: 'Workflow Stack', value: 'n8n, Make.com, OpenAI, Claude, Google Calendar' },
      { label: 'Best Fit', value: 'Dental clinics, salons, real estate agencies, Dubai SMEs' },
      { label: 'Delivery Model', value: 'Free demo first, pay on approval, 10-day guarantee' },
    ],
    coreCapabilities: [
      'WhatsApp AI automation for clinics and salons with visit reminders',
      'WhatsApp chatbot for real estate leads asking budget, area, and viewing dates',
      'Instant form-to-WhatsApp follow-up triggered by WordPress or ads',
      'Approved FAQ answers using RAG so the bot never invents policies',
    ],
    techStack: ['WhatsApp API', 'n8n', 'Make.com', 'OpenAI', 'Claude', 'Google Calendar', 'Google Sheets'],
    architectureOverview: 'Incoming WhatsApp messages hit an authenticated n8n webhook. The workflow checks conversation state, retrieves approved answers from your FAQ or listing sheet, books open calendar slots or updates your CRM, and sends clean follow-up reminders.',
    contentSections: [
      {
        h2Question: 'How WhatsApp AI automation helps clinics and salons reduce missed bookings',
        capsuleAnswer: 'Patients and salon guests prefer quick WhatsApp messages over phone queues. An automated assistant answers prices, hours, and location instantly, books open slots, and sends appointment reminders.',
        technicalBreakdown: 'Medical and urgent questions route straight to your front desk staff. Routine booking, rescheduling, and directions run automatically 24/7 so your team focuses on visitors in front of them.',
      },
      {
        h2Question: 'How real estate teams qualify WhatsApp leads automatically',
        capsuleAnswer: 'When a buyer clicks a property ad or website button, the WhatsApp chatbot asks preferred area, budget, timeline, and bedrooms, then books a viewing and logs the lead for your agent.',
        technicalBreakdown: 'That keeps leads warm in Dubai, Pakistan, the UK, and other WhatsApp-first markets while eliminating manual spreadsheet entry.',
      },
    ],
    comparisonH2: 'Manual WhatsApp phone juggling vs automated WhatsApp flows',
    comparisonCapsule: 'Answering every inquiry quickly matters most when buyers message several businesses at once.',
    comparisonTitle: 'Manual Replies vs WhatsApp AI Automation',
    comparisonItems: [
      { feature: 'Reply speed', standard: 'Hours late during busy desk hours', engineered: 'Instant response 24/7 via Business API' },
      { feature: 'Booking follow-up', standard: 'Forgotten chats and no-shows', engineered: 'Automated confirmation and reminder messages' },
      { feature: 'Lead tracking', standard: 'Buried inside one staff phone', engineered: 'Every lead logged cleanly in CRM or Sheets' },
    ],
    benchmarks: [
      { metric: '20', value: 'n8n Projects', label: 'Automation workflows delivered' },
      { metric: '30 to 60%', value: 'Workload Cut', label: 'Less manual chat and admin entry' },
      { metric: '10 days', value: 'Guarantee', label: 'Post-launch fix guarantee' },
    ],
    faqH2: 'Frequently asked questions about WhatsApp AI automation',
    faqCapsule: 'Clear answers on official WhatsApp API safety, clinics, real estate, and human handoff.',
    faqs: [
      {
        question: 'Do you use the official WhatsApp Business API?',
        answer: 'Yes. I build workflows using the official WhatsApp Business API so your business number follows platform rules and avoids risky unofficial tools.',
      },
      {
        question: 'Can a clinic staff member take over a WhatsApp chat anytime?',
        answer: 'Yes. Conversations pause automation immediately when a staff member replies or when a visitor asks to talk to a real person.',
      },
      {
        question: 'Can it trigger reminders to reduce missed appointments?',
        answer: 'Yes. Using approved WhatsApp template messages, n8n can send booking confirmations and day-before reminders automatically.',
      },
      {
        question: 'Can it connect directly to my WordPress website or Facebook Lead Ads?',
        answer: 'Yes. New website forms and ad leads can trigger an immediate approved WhatsApp greeting and save straight into your CRM.',
      },
    ],
    relatedSlugs: ['ai-chatbots-rag', 'ai-voice-agents', 'workflow-automation-n8n'],
  },

  'excel-automation-data-cleaning': {
    slug: 'excel-automation-data-cleaning',
    title: 'Excel automation and data cleaning',
    badge: 'DATA ANALYST • EXCEL & PYTHON',
    shortDesc: 'Excel automation, Excel data cleaning, PDF to Excel conversion, and repeatable automated reporting built to eliminate manual copy-paste.',
    metaTitle: 'Excel Automation & Data Cleaning | Sheharyar Siraj',
    metaDescription: 'Hire a data analyst for Excel automation, Excel data cleaning, PDF to Excel conversion, and automated reporting using Power Query and Python. Get a free demo.',
    aeoDirectAnswer: 'I provide Excel automation, Excel data cleaning, PDF to Excel extraction, and automated reporting services. Using Excel, Power Query, SQL, and Python, I clean messy spreadsheets and turn hours of weekly copy-paste work into reliable one-click reports.',
    keyTakeaways: [
      'Excel data cleaning for duplicates, broken dates, inconsistent names, and messy CSV exports.',
      'Automated PDF to Excel extraction for bank statements, invoices, and vendor reports.',
      'Power Query and Python pipelines that refresh recurring reports cleanly.',
      'Easy upgrade path into interactive Power BI dashboards when your team outgrows Excel.',
    ],
    specs: [
      { label: 'Core Tools', value: 'Excel, Power Query, Python (Pandas), SQL, Power BI' },
      { label: 'Common Inputs', value: 'CSV, XLSX, PDFs, invoices, CRM exports, SQL dumps' },
      { label: 'Outputs', value: 'Clean workbooks, pivot dashboards, automated scripts' },
      { label: 'Delivery Model', value: 'Free demo first, pay on approval, 10-day guarantee' },
    ],
    coreCapabilities: [
      'Excel automation replacing repetitive weekly copy-paste routines',
      'Excel data cleaning and validation rules to prevent future errors',
      'PDF to Excel conversion pipelines with accuracy checks',
      'Automated executive reporting templates with clear KPI summaries',
    ],
    techStack: ['Excel', 'Power Query', 'Python', 'Pandas', 'SQL', 'Power BI'],
    architectureOverview: 'Raw spreadsheets, CSVs, and PDFs are dropped into one clean input folder. Repeatable Power Query or Python scripts clean formatting, remove duplicates, validate totals against source counts, and output a formatted Excel report ready for review.',
    contentSections: [
      {
        h2Question: 'What kinds of messy files can Excel data cleaning fix?',
        capsuleAnswer: 'Duplicate rows, mixed date formats, split names and addresses, trailing spaces, broken VLOOKUPs, multi-tab exports, and unformatted PDF tables that refuse to paste cleanly.',
        technicalBreakdown: 'Instead of fixing the same file by hand every week, I build repeatable Power Query or Python cleaning steps so next month takes minutes instead of hours.',
      },
      {
        h2Question: 'Should you automate in Excel or move to Power BI?',
        capsuleAnswer: 'Keep Excel when your team needs editable spreadsheets, budgets, or quick CSV handouts. Add Power BI when multiple managers need live filtered KPI dashboards pulled from SQL or several systems.',
        technicalBreakdown: 'I often start by automating your Excel data cleaning first, then connect that clean output straight into a Power BI dashboard once your reporting rules are locked.',
      },
    ],
    comparisonH2: 'Manual weekly spreadsheet prep vs automated Excel workflows',
    comparisonCapsule: 'Manual copy-paste errors silently distort profit, payroll, and sales totals. Repeatable scripts verify every row.',
    comparisonTitle: 'Manual Cleaning vs Automated Excel Pipeline',
    comparisonItems: [
      { feature: 'Weekly prep time', standard: 'Hours spent fixing formats by hand', engineered: 'Drop file in folder and click Refresh' },
      { feature: 'Accuracy', standard: 'Silent formula breaks and duplicate rows', engineered: 'Tested validation checks and clean source totals' },
      { feature: 'PDF extraction', standard: 'Retyping numbers from statements', engineered: 'Scripted PDF to Excel extraction verified against sums' },
    ],
    benchmarks: [
      { metric: '30 to 60%', value: 'Workload Cut', label: 'Less manual admin and spreadsheet prep' },
      { metric: '3-month', value: 'Internship', label: 'Dedicated data analytics training plus commercial work' },
      { metric: '10 days', value: 'Guarantee', label: 'Post-launch fix guarantee' },
    ],
    faqH2: 'Frequently asked questions about Excel automation',
    faqCapsule: 'Direct answers on data privacy, messy CSVs, PDF to Excel, and Power Query training.',
    faqs: [
      {
        question: 'Can you clean a messy spreadsheet or CSV with thousands of rows?',
        answer: 'Yes. I handle deduplication, formatting, standardizing text and dates, merging multiple tabs, and building checks so totals match your source records.',
      },
      {
        question: 'Can you convert recurring PDF reports or invoices into clean Excel sheets?',
        answer: 'Yes. I build repeatable Python and Power Query scripts that pull tables from PDFs into structured Excel rows and flag any row that fails total checks.',
      },
      {
        question: 'Will my sensitive business data stay private?',
        answer: 'Yes. You can share masked or sample rows for the free demo. Production scripts run directly on your own machine or company workspace.',
      },
      {
        question: 'Will my team know how to run the automated report after handover?',
        answer: 'Yes. Every delivery includes a short walkthrough video and plain-English instructions showing how to drop in new files and refresh.',
      },
    ],
    relatedSlugs: ['data-analytics-power-bi', 'data-science', 'workflow-automation-n8n'],
  },
};
