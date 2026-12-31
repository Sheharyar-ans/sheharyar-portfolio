export interface PricingItem {
  id: string;
  name: string;
  priceDisplay: string;
  minPrice: number;
  unitText?: 'ONE_TIME' | 'MON' | 'HUR';
  scope: string;
  serviceSlug?: string;
  servicePath?: string;
  serviceLabel?: string;
}

export interface PricingGroup {
  id: string;
  pillar: string;
  tagline: string;
  items: PricingItem[];
}

export interface ServicePriceBlock {
  label: string;
  priceDisplay: string;
  note: string;
  minPrice: number;
}

export const PRICING_POLICY_NOTE =
  'Every price is a starting point in USD. Final fixed quote is confirmed after a free demo, with pay on approval and a 10-day post-launch guarantee.';

export const THIRD_PARTY_COSTS_NOTE =
  'Third-party costs (Vapi/Twilio minutes, API usage, hosting, and licences) are billed at cost and are not included.';

export const PRICING_GROUPS: PricingGroup[] = [
  {
    id: 'ai-product-engineering',
    pillar: 'AI Product Engineering',
    tagline: 'End-to-end AI SaaS MVPs, Claude Code builds, and rescuing stalled vibe coded apps.',
    items: [
      {
        id: 'ai-saas-mvp',
        name: 'AI Product / SaaS MVP (vibe coding, Claude Code)',
        priceDisplay: 'from $1,990',
        minPrice: 1990,
        unitText: 'ONE_TIME',
        scope:
          'Scoped MVP build with React, TypeScript, Python, SQL, and LLM APIs. Includes clean auth, server-side API key safety, core flows tested on mobile and desktop, and live deployment.',
        servicePath: '/services/ai-product-engineering/',
        serviceLabel: 'AI product engineering',
      },
      {
        id: 'vibe-code-rescue',
        name: 'Vibe coded app fix and rescue',
        priceDisplay: 'from $390',
        minPrice: 390,
        unitText: 'ONE_TIME',
        scope:
          'Audit and fix stalled prototypes built in Lovable, Cursor, Bolt, or Claude Code. Covers broken forms, login bugs, exposed keys, database wiring, and launch readiness.',
        servicePath: '/services/vibe-coding-engineering/',
        serviceLabel: 'Vibe coding developer',
      },
    ],
  },
  {
    id: 'agentic-workflows',
    pillar: 'Agentic Workflows',
    tagline: 'AI receptionists, n8n workflows, RAG chatbots, WhatsApp automation, and custom MCP servers.',
    items: [
      {
        id: 'ai-voice-receptionist',
        name: 'AI voice receptionist for clinics and small business',
        priceDisplay: 'from $990 setup + $199/month care',
        minPrice: 990,
        unitText: 'ONE_TIME',
        scope:
          'Inbound or outbound voice AI agent built with Vapi, Retell, and Twilio. Answers calls, qualifies leads, books calendar slots, and transfers urgent callers to staff. Call minutes billed at cost.',
        servicePath: '/services/ai-voice-agents/',
        serviceLabel: 'AI voice receptionist service',
      },
      {
        id: 'single-n8n-workflow',
        name: 'Single n8n / Make / Zapier workflow automation',
        priceDisplay: 'from $390',
        minPrice: 390,
        unitText: 'ONE_TIME',
        scope:
          'One production workflow connecting your forms, CRM, email, or spreadsheets with retry rules, error alerts, real sample testing, and full credential handover.',
        servicePath: '/services/workflow-automation-n8n/',
        serviceLabel: 'n8n workflow automation',
      },
      {
        id: 'multi-workflow-system',
        name: 'Multi-workflow automation system (3-5 workflows)',
        priceDisplay: 'from $1,490',
        minPrice: 1490,
        unitText: 'ONE_TIME',
        scope:
          'Connected lead capture, CRM sync, follow-up reminders, and reporting across 3 to 5 workflows using n8n, Make.com, Zapier, or LangGraph with human approval steps.',
        servicePath: '/services/agentic-ai-applications/',
        serviceLabel: 'Agentic AI workflows',
      },
      {
        id: 'rag-chatbot',
        name: 'AI Chatbot / RAG chatbot development',
        priceDisplay: 'from $790',
        minPrice: 790,
        unitText: 'ONE_TIME',
        scope:
          'Website or WooCommerce chat agent grounded strictly in your approved docs, FAQs, and pages. Includes lead capture into your CRM and clean handoff to human staff.',
        servicePath: '/services/ai-chatbots-rag/',
        serviceLabel: 'RAG chatbot service',
      },
      {
        id: 'whatsapp-automation',
        name: 'WhatsApp automation for clinics and real estate',
        priceDisplay: 'from $490',
        minPrice: 490,
        unitText: 'ONE_TIME',
        scope:
          'Official WhatsApp Business API flow connected through n8n or Make.com for instant replies, appointment booking, reminders, lead qualification, and human takeover.',
        servicePath: '/services/whatsapp-automation/',
        serviceLabel: 'WhatsApp automation',
      },
      {
        id: 'mcp-server',
        name: 'Custom MCP server development',
        priceDisplay: 'from $990',
        minPrice: 990,
        unitText: 'ONE_TIME',
        scope:
          'Connect your internal APIs, CRMs, WordPress sites, or SQL databases safely to Claude and ChatGPT using strict JSON schemas, scoped read/write permissions, and request logs.',
        servicePath: '/services/mcp-server-development/',
        serviceLabel: 'MCP server development',
      },
    ],
  },
  {
    id: 'data-analytics',
    pillar: 'Data Analytics',
    tagline: 'Power BI dashboards, SQL reporting, Excel automation, and clean recurring reports.',
    items: [
      {
        id: 'power-bi-single',
        name: 'Power BI dashboard development (single source)',
        priceDisplay: 'from $490',
        minPrice: 490,
        unitText: 'ONE_TIME',
        scope:
          'Interactive Power BI KPI dashboard built from one clean Excel, CSV, or SQL source with Power Query cleanup, core DAX measures, and a walkthrough video.',
        servicePath: '/services/data-analytics-power-bi/',
        serviceLabel: 'Power BI dashboard developer',
      },
      {
        id: 'power-bi-multi',
        name: 'Power BI dashboard (multi-source with data modelling)',
        priceDisplay: 'from $1,490',
        minPrice: 1490,
        unitText: 'ONE_TIME',
        scope:
          'Connect multiple SQL, CRM, and Excel sources into a structured star-schema model with verified DAX KPIs, scheduled refresh setup, and desktop/mobile views.',
        servicePath: '/services/data-analytics-power-bi/',
        serviceLabel: 'Multi-source BI dashboards',
      },
      {
        id: 'excel-automation',
        name: 'Excel automation and data cleaning',
        priceDisplay: 'from $190',
        minPrice: 190,
        unitText: 'ONE_TIME',
        scope:
          'Clean messy CSV or Excel files, automate PDF to Excel extraction, fix broken formulas, and build repeatable Power Query or Python reporting templates.',
        servicePath: '/services/excel-automation-data-cleaning/',
        serviceLabel: 'Excel automation & cleaning',
      },
    ],
  },
  {
    id: 'wordpress-woocommerce',
    pillar: 'WordPress and WooCommerce',
    tagline: 'Clean, fast sites and online stores ready for AI chatbot and n8n add-ons.',
    items: [
      {
        id: 'wordpress-website',
        name: 'WordPress website development',
        priceDisplay: 'from $750',
        minPrice: 750,
        unitText: 'ONE_TIME',
        scope:
          'Responsive WordPress site built with Elementor or clean custom PHP, mobile testing, Core Web Vitals cleanup, connected contact forms, and editor walkthrough.',
        servicePath: '/services/custom-wordpress-development/',
        serviceLabel: 'Custom WordPress developer',
      },
      {
        id: 'woocommerce-store',
        name: 'WooCommerce store development',
        priceDisplay: 'from $990',
        minPrice: 990,
        unitText: 'ONE_TIME',
        scope:
          'Complete WooCommerce setup covering product pages, payment gateways, shipping rules, speed cleanup, HPOS readiness, and mobile checkout testing.',
        servicePath: '/services/woocommerce-systems-architecture/',
        serviceLabel: 'WooCommerce developer',
      },
    ],
  },
  {
    id: 'monthly-care',
    pillar: 'Monthly Care and Consulting',
    tagline: 'Ongoing monitoring, tweaks, and advisory support after launch.',
    items: [
      {
        id: 'monthly-care-retainer',
        name: 'Monthly care and optimisation retainer',
        priceDisplay: 'from $199/month',
        minPrice: 199,
        unitText: 'MON',
        scope:
          'Ongoing monitoring, workflow fixes, prompt tuning, dashboard refresh checks, and small WordPress updates so live systems stay dependable.',
        servicePath: '/free-demo/',
        serviceLabel: 'Request retainer details',
      },
      {
        id: 'hourly-consulting',
        name: 'Hourly consulting',
        priceDisplay: '$40/hour',
        minPrice: 40,
        unitText: 'HUR',
        scope:
          'Focused troubleshooting, architecture review, tool selection across n8n/Make/Zapier, or hands-on SQL, Power BI, and Claude Code debugging.',
        servicePath: '/free-demo/',
        serviceLabel: 'Book via free demo',
      },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: 'How much does an AI receptionist cost?',
    answer:
      'An AI voice receptionist starts from $990 setup plus $199/month care. Call minutes and telephony usage (Vapi, Retell, Twilio) are billed at cost and are not included. Exact scope is confirmed after a free demo.',
  },
  {
    question: 'How much does n8n automation cost?',
    answer:
      'A single n8n, Make.com, or Zapier workflow starts from $390. A multi-workflow automation system with 3 to 5 connected workflows starts from $1,490. Hosting and API usage are billed at cost.',
  },
  {
    question: 'How much does a Power BI dashboard cost?',
    answer:
      'A single-source Power BI dashboard starts from $490. A multi-source Power BI dashboard with full data modelling starts from $1,490. Excel automation and data cleaning starts from $190.',
  },
  {
    question: 'Do you charge before delivery?',
    answer:
      'No. You get a free demo first, review the working build, and pay on approval. Every build comes with a 10-day post-launch guarantee.',
  },
  {
    question: 'What is not included?',
    answer:
      'Third-party costs such as Vapi or Twilio call minutes, LLM API usage, server hosting, domains, and paid software licences are billed at cost and are not included in the starting prices.',
  },
];

export const SERVICE_STARTING_PRICES: Record<string, ServicePriceBlock> = {
  'ai-product-engineering': {
    label: 'AI Product / SaaS MVP',
    priceDisplay: 'from $1,990',
    minPrice: 1990,
    note: 'AI SaaS MVP builds with Claude Code and vibe coding start from $1,990. Vibe coded app fix and rescue starts from $390.',
  },
  'vibe-coding-engineering': {
    label: 'Vibe coded app fix and rescue',
    priceDisplay: 'from $390',
    minPrice: 390,
    note: 'Fixes and launch prep start from $390. Full AI Product / SaaS MVPs start from $1,990.',
  },
  'ai-engineering': {
    label: 'AI engineering and integrations',
    priceDisplay: 'from $990',
    minPrice: 990,
    note: 'MCP and API integrations start from $990. Full AI Product / SaaS MVPs start from $1,990. Hourly consulting is $40/hour.',
  },
  'workflow-automation-n8n': {
    label: 'n8n / Make / Zapier automation',
    priceDisplay: 'from $390',
    minPrice: 390,
    note: 'Single workflow starts from $390. Multi-workflow automation systems (3-5 workflows) start from $1,490.',
  },
  'agentic-ai-applications': {
    label: 'Multi-workflow AI automation system',
    priceDisplay: 'from $1,490',
    minPrice: 1490,
    note: 'Multi-workflow systems (3-5 workflows) start from $1,490. Single workflows start from $390.',
  },
  'ai-voice-agents': {
    label: 'AI voice receptionist setup',
    priceDisplay: 'from $990 setup + $199/month care',
    minPrice: 990,
    note: 'Call minutes (Vapi, Retell, Twilio) are billed at cost and are not included.',
  },
  'ai-chatbots-rag': {
    label: 'AI Chatbot / RAG chatbot',
    priceDisplay: 'from $790',
    minPrice: 790,
    note: 'Custom RAG chatbot development starts from $790. WhatsApp automation starts from $490.',
  },
  'whatsapp-automation': {
    label: 'WhatsApp automation',
    priceDisplay: 'from $490',
    minPrice: 490,
    note: 'Official WhatsApp Business API workflows start from $490. Monthly care retainer starts from $199/month.',
  },
  'mcp-server-development': {
    label: 'MCP server development',
    priceDisplay: 'from $990',
    minPrice: 990,
    note: 'Custom MCP server builds start from $990. Hourly consulting is $40/hour.',
  },
  'data-analytics-power-bi': {
    label: 'Power BI dashboard development',
    priceDisplay: 'from $490',
    minPrice: 490,
    note: 'Single-source Power BI dashboards start from $490. Multi-source dashboards with data modelling start from $1,490.',
  },
  'excel-automation-data-cleaning': {
    label: 'Excel automation and data cleaning',
    priceDisplay: 'from $190',
    minPrice: 190,
    note: 'Excel automation, data cleaning, and PDF to Excel workflows start from $190.',
  },
  'data-science': {
    label: 'Data modelling and analytics',
    priceDisplay: 'from $1,490',
    minPrice: 1490,
    note: 'Multi-source analytics and data modelling start from $1,490. Hourly consulting is $40/hour.',
  },
  'custom-wordpress-development': {
    label: 'WordPress website',
    priceDisplay: 'from $750',
    minPrice: 750,
    note: 'WordPress websites start from $750. Optional AI chatbot add-ons start from $790.',
  },
  'woocommerce-systems-architecture': {
    label: 'WooCommerce store',
    priceDisplay: 'from $990',
    minPrice: 990,
    note: 'WooCommerce stores start from $990. Monthly care starts from $199/month.',
  },
  'white-label-agency-automation': {
    label: 'White label builds for agencies',
    priceDisplay: 'from $390',
    minPrice: 390,
    note: 'Single n8n workflow from $390, WordPress site from $750, WooCommerce store from $990, hourly consulting $40/hour.',
  },
};

export function getAllPricingOffers() {
  return PRICING_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      '@type': 'Offer',
      name: item.name,
      description: item.scope,
      url: `https://sheharyarsiraj.com${item.servicePath || '/pricing/'}`,
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
        minPrice: item.minPrice,
        ...(item.unitText === 'MON' ? { unitText: 'MONTH' } : {}),
        ...(item.unitText === 'HUR' ? { unitText: 'HOUR' } : {}),
      },
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.scope,
      },
    }))
  );
}
