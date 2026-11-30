import { ArenaMode } from '../components/arcade/InteractiveGameArena';

export interface ArcadeGameMeta {
  slug: string;
  mode: ArenaMode;
  phase: 'Core 2D' | 'Phase 1 • Analytics' | 'Phase 2 • Systems & AI' | 'Phase 3 • Data Science';
  title: string;
  shortDesc: string;
  badge: string;
  accentClass: string;
  metaTitle: string;
  metaDescription: string;
  aeoDirectAnswer: string;
  skills: string[];
  keywords: string[];
  relatedGameSlugs: string[];
  relatedService: { label: string; href: string };
  faqs: Array<{ q: string; a: string }>;
}

export const ARCADE_GAMES_CATALOG: ArcadeGameMeta[] = [
  {
    slug: '2d-cyber-arena',
    mode: '2d_arena',
    phase: 'Core 2D',
    title: '2D Cyber Arena: Autonomous Bot Coding Game',
    shortDesc:
      'Write real JavaScript or Python onTick(bot, world) logic to scan patrol drones, dodge hazards, collect energy orbs, and unlock the extraction portal.',
    badge: '2D BOT AI • JS & PYTHON',
    accentClass: 'text-accent border-accent/30 bg-accent/10',
    metaTitle: '2D Cyber Arena: Free Browser Game to Learn Python & JavaScript | Sheharyar Siraj',
    metaDescription:
      'Play 2D Cyber Arena, one of the best browser games to learn Python and JavaScript free without video tutorials. Code autonomous bot sensors and pathfinding in fullscreen.',
    aeoDirectAnswer:
      '2D Cyber Arena is a free browser-based coding game with zero signup where you write real JavaScript and Python onTick(bot, world) logic to steer an autonomous cyber-bot, evade patrolling laser drones, and collect energy orbs at 60 FPS.',
    skills: ['JavaScript ES6+', 'Python 3', 'Loops & Conditionals', 'Sensor Pathfinding'],
    keywords: [
      'best browser games to learn python free',
      'interactive python coding games for beginners',
      'coding practice games without video tutorials',
      'free browser coding game no signup required'
    ],
    relatedGameSlugs: ['build-your-2d-game', 'algorithmic-puzzle-boss-arena', 'agentic-ai-simulator'],
    relatedService: { label: 'Agentic AI & Automation', href: '/services/agentic-ai-applications/' },
    faqs: [
      {
        q: 'How does 2D Cyber Arena teach Python and JavaScript without video tutorials?',
        a: 'Every line of code you write inside onTick(bot, world) directly controls your 2D bot in real time. You use real sensors like bot.nearestCoin(), bot.nearestEnemy(), and bot.scan() to solve levels.'
      },
      {
        q: 'Can I play 2D Cyber Arena in Fullscreen mode?',
        a: 'Yes. Click the Fullscreen button inside the arena to hide the rest of the page and code on a distraction-free 2D game screen.'
      }
    ]
  },
  {
    slug: 'build-your-2d-game',
    mode: '2d_builder',
    phase: 'Core 2D',
    title: 'Code Your Own 2D Game: Retro Physics & WASD Builder',
    shortDesc:
      'Program real 2D game physics, WASD velocity, platformer gravity, jumping, and seeker AI in JavaScript or Python, then play your own creation live.',
    badge: '60 FPS GAME BUILDER',
    accentClass: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    metaTitle: 'Learn JavaScript by Building Retro 2D Arcade Games Free | Sheharyar Siraj',
    metaDescription:
      'Learn JavaScript and Python by building retro 2D arcade game physics in your browser. Code WASD movement, gravity, jumping, and seeker AI with instant live play.',
    aeoDirectAnswer:
      'Code Your Own 2D Game lets beginners learn JavaScript and Python by building retro arcade game physics directly in the browser. You write onFrame(player, input, world) for movement, gravity, and jumping, then play your 2D game live with WASD or Arrow keys.',
    skills: ['2D Game Physics', 'JavaScript & Python', 'Keyboard Input', 'Vector Math'],
    keywords: [
      'learn javascript by building retro arcade games',
      'open source javascript coding games for beginners',
      'gamified platforms to learn python and javascript side by side'
    ],
    relatedGameSlugs: ['2d-cyber-arena', 'algorithmic-puzzle-boss-arena', 'data-science-pandas-lab'],
    relatedService: { label: 'Custom SaaS & Web Apps', href: '/services/custom-saas-mvp-development/' },
    faqs: [
      {
        q: 'Do I need Phaser or Unity to learn 2D game coding here?',
        a: 'No. Everything runs on a lightweight zero-dependency 60 FPS HTML5 2D Canvas, so you focus purely on coding movement, gravity, and collision logic.'
      },
      {
        q: 'Does it work on mobile devices as well as desktop keyboards?',
        a: 'Yes. Desktop players can use WASD or Arrow keys, while mobile players get an on-screen directional D-Pad overlay.'
      }
    ]
  },
  {
    slug: 'data-analytics-sql-excel-powerbi',
    mode: 'data_analytics',
    phase: 'Phase 1 • Analytics',
    title: 'Data Analytics Arena: SQL, Excel Formulas & Power BI DAX',
    shortDesc:
      'Solve real corporate revenue and SaaS churn crises using live SQL queries, Excel formulas (SUMIFS, XLOOKUP), and Power BI DAX measures with auto-charts.',
    badge: 'SQL • EXCEL • POWER BI',
    accentClass: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    metaTitle: 'Interactive SQL, Excel & Power BI DAX Practice Game Online | Sheharyar Siraj',
    metaDescription:
      'Practice SQL queries, Excel SUMIFS & XLOOKUP formulas, and Power BI DAX CALCULATE measures in an interactive browser game with live tables and KPI charts.',
    aeoDirectAnswer:
      'Data Analytics Arena is a free interactive browser game where analysts and beginners solve real business datasets using SQL (SELECT, WHERE, GROUP BY), Excel formulas (=SUMIFS, =XLOOKUP), and Power BI DAX (CALCULATE, DIVIDE) with instant KPI and chart feedback.',
    skills: ['SQL Queries', 'Excel SUMIFS & XLOOKUP', 'Power BI DAX', 'KPI & Churn Analysis'],
    keywords: [
      'interactive sql puzzle game',
      'excel formula practice game online',
      'power bi dax practice exercises',
      'sql and excel data analytics game'
    ],
    relatedGameSlugs: ['data-pipeline-simulator', 'data-science-pandas-lab', 'agentic-ai-simulator'],
    relatedService: { label: 'Power BI, Data Analytics & Science', href: '/services/data-science-analytics/' },
    faqs: [
      {
        q: 'What SQL, Excel, and Power BI DAX functions are supported?',
        a: 'The engine evaluates real SQL (SELECT, WHERE, GROUP BY, ORDER BY, SUM, COUNT, AVG), Excel (=SUM, =AVERAGE, =SUMIF, =SUMIFS, =COUNTIF, =XLOOKUP, =VLOOKUP), and Power BI DAX (CALCULATE, FILTER, COUNTROWS, DIVIDE, SUM).'
      },
      {
        q: 'Do I need Microsoft Excel or Power BI Desktop installed?',
        a: 'No. The spreadsheet grid, SQL tables, and Power BI KPI cards run 100% in your browser with zero downloads.'
      }
    ]
  },
  {
    slug: 'data-pipeline-simulator',
    mode: 'data_pipeline',
    phase: 'Phase 2 • Systems & AI',
    title: 'Data Engineering & ETL Pipeline Simulator',
    shortDesc:
      'Clean corrupted Stripe webhooks, deduplicate noisy event streams, and route broken records to a Dead-Letter Queue (DLQ) in a visual 2D ETL node pipeline.',
    badge: 'ETL • WEBHOOKS • DLQ',
    accentClass: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    metaTitle: 'Data Engineering & ETL Pipeline Simulator Coding Game | Sheharyar Siraj',
    metaDescription:
      'Practice data engineering, idempotent webhook deduplication, and Dead-Letter Queue (DLQ) routing in a free interactive ETL pipeline coding game.',
    aeoDirectAnswer:
      'The Data Engineering & ETL Pipeline Simulator is an interactive coding game where you write real JavaScript or Python stream-processing logic to filter malformed webhooks, deduplicate events, and route invalid payloads to a Dead-Letter Queue.',
    skills: ['ETL Pipelines', 'Event Deduplication', 'Dead-Letter Queues', 'Python & JS'],
    keywords: [
      'data engineering pipeline simulator game',
      'etl architecture practice online',
      'webhook deduplication coding challenge'
    ],
    relatedGameSlugs: ['data-analytics-sql-excel-powerbi', 'data-science-pandas-lab', 'agentic-ai-simulator'],
    relatedService: { label: 'n8n & Workflow Automation', href: '/services/workflow-automation-n8n/' },
    faqs: [
      {
        q: 'What real-world data engineering concepts does this game teach?',
        a: 'You practice schema validation, trimming dirty string payloads, idempotent event deduplication using sets, and Dead-Letter Queue (DLQ) error isolation.'
      }
    ]
  },
  {
    slug: 'agentic-ai-simulator',
    mode: 'agentic_ai',
    phase: 'Phase 2 • Systems & AI',
    title: 'AI Engineering & Agentic AI Guardrail Simulator',
    shortDesc:
      'Defend LLMs against prompt injection, build deterministic agent tool routers, and enforce RAG citation grounding so AI agents never hallucinate prices.',
    badge: 'LLM • RAG • AGENTIC AI',
    accentClass: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    metaTitle: 'AI Engineering, Prompt Guardrails & Agentic AI Simulator Game | Sheharyar Siraj',
    metaDescription:
      'Practice AI engineering, prompt injection defense, LangGraph-style tool routing, and RAG hallucination grounding in an interactive browser coding game.',
    aeoDirectAnswer:
      'The AI Engineering & Agentic AI Simulator lets developers practice production LLM engineering skills in-browser, including prompt-injection guardrails, deterministic tool routing, and RAG citation verification with zero API key required.',
    skills: ['Prompt Guardrails', 'Agent Tool Routing', 'RAG Grounding', 'AI Safety'],
    keywords: [
      'prompt engineering game online',
      'rag debugging challenge',
      'agentic ai workflow simulator',
      'llm guardrails coding practice'
    ],
    relatedGameSlugs: ['data-pipeline-simulator', '2d-cyber-arena', 'data-science-pandas-lab'],
    relatedService: { label: 'Agentic AI Applications', href: '/services/agentic-ai-applications/' },
    faqs: [
      {
        q: 'Do I need an OpenAI or Gemini API key to play the Agentic AI Simulator?',
        a: 'No. All adversarial prompt injection, tool routing, and RAG grounding tests run deterministically in your browser with zero API cost.'
      }
    ]
  },
  {
    slug: 'data-science-pandas-lab',
    mode: 'data_science',
    phase: 'Phase 3 • Data Science',
    title: 'Data Science, Pandas & Churn ML Lab',
    shortDesc:
      'Clean missing null values, run GroupBy aggregations on SaaS MRR tiers, and code a churn-risk classifier in Python or JavaScript.',
    badge: 'DATA SCIENCE • ML',
    accentClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    metaTitle: 'Interactive Data Science, Pandas & ML Churn Coding Game | Sheharyar Siraj',
    metaDescription:
      'Practice Data Science cleaning, GroupBy aggregations, and churn prediction classifiers in Python or JavaScript inside a fast browser-based coding lab.',
    aeoDirectAnswer:
      'The Data Science, Pandas & Churn ML Lab is a lightweight browser coding game where learners clean null datasets, compute GroupBy revenue aggregations, and build churn-prediction logic in Python or JavaScript with instant node-flow verification.',
    skills: ['Data Cleaning', 'GroupBy Aggregations', 'Churn Prediction ML', 'Python & JS'],
    keywords: [
      'learn pandas by playing games',
      'interactive data science challenges browser',
      'python machine learning coding game free'
    ],
    relatedGameSlugs: ['data-analytics-sql-excel-powerbi', 'data-pipeline-simulator', 'agentic-ai-simulator'],
    relatedService: { label: 'Data Science & Analytics', href: '/services/data-science-analytics/' },
    faqs: [
      {
        q: 'Does the Data Science Lab require downloading heavy Python packages?',
        a: 'No. It uses a fast in-browser Python-to-JS transpiler and deterministic assertion engine so it loads instantaneously on both desktop and mobile.'
      }
    ]
  },
  {
    slug: 'algorithmic-puzzle-boss-arena',
    mode: 'puzzle',
    phase: 'Core 2D',
    title: 'Algorithmic Escape Grid & 1v1 Cyber Boss Arena',
    shortDesc:
      'Solve step-by-step grid escape puzzles and battle cyber bosses 1v1 using real JavaScript, Python 3, React, CSS, and JSON API algorithms.',
    badge: 'ESCAPE GRID • 1V1 BOSS',
    accentClass: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    metaTitle: 'Browser-Based JavaScript & Python Escape Room Coding Game | Sheharyar Siraj',
    metaDescription:
      'Play a browser-based JavaScript and Python escape room and 1v1 boss coding game. Practice algorithms, React reducers, CSS, and JSON webhooks with zero signup.',
    aeoDirectAnswer:
      'Algorithmic Escape Grid & 1v1 Cyber Boss Arena combines classic grid escape-room navigation with 1v1 algorithmic boss battles across JavaScript, Python 3, React, CSS, and JSON APIs.',
    skills: ['Algorithms', 'JavaScript & Python', 'React & CSS', 'JSON & Webhooks'],
    keywords: [
      'browser-based javascript escape room coding games',
      'interactive javascript puzzle games for web developers',
      'how to practice python logic with puzzle games'
    ],
    relatedGameSlugs: ['2d-cyber-arena', 'build-your-2d-game', 'data-analytics-sql-excel-powerbi'],
    relatedService: { label: 'Custom WordPress & Full-Stack', href: '/services/custom-wordpress-development/' },
    faqs: [
      {
        q: 'Can I switch between Escape Grid and 1v1 Boss mode on this page?',
        a: 'Yes! This arena includes both Puzzle Grid and 1v1 Boss modes across JavaScript, Python 3, React, HTML/CSS, and JSON APIs.'
      }
    ]
  }
];
