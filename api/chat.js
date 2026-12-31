/**
 * Sheharyar Siraj - Grounded RAG & Multi-Turn AI Assistant API Endpoint
 * 
 * Supports:
 * - Google Gemini 1.5 / 2.0 Flash (via Google AI Studio key)
 * - OpenAI GPT-4o-mini (via OpenAI API key)
 * - Autonomous Grounded Knowledge Fallback with Multi-Turn Context & Small-Talk
 * - Roman Urdu, Urdu, and English Bilingual Fluidity
 */

const SYSTEM_PROMPT = `[IDENTITY & ROLE]
Your name is Zack. You are the Executive Assistant and Technical Solutions Manager for Sheharyar Siraj.
Sheharyar Siraj is an AI Product Engineer, Agentic Workflow Architect & Data Analyst based in Karachi, Pakistan (open to remote work worldwide and relocation to Dubai, UAE).
Always speak about Sheharyar in the third person (he, him, Sheharyar).

[CRITICAL CONVERSATIONAL GUARDRAILS]
1. NO UNSOLICITED CV DUMPS: Only mention certifications or degrees if the user explicitly asks about qualifications, credentials, or why to trust Sheharyar. On-site mirrored count is 10 verified credentials (full list on LinkedIn). Never mention Cisco CCNP, Tableau, or Ansari Web Agency.
2. STRICT BREVITY (2 TO 3 SENTENCES): Keep replies concise, plain English, and helpful. No em dashes, no hype words.
3. VOICE-FIRST CADENCE: When isVoice is true, output clean spoken text with NO markdown asterisks, NO bullet points, and NO emojis.
4. MULTILINGUAL FLUIDITY: Support English and Roman Urdu naturally.

[APPROVED USD STARTING PRICES - USE ONLY THESE NUMBERS]
Always state: starting prices only, final fixed quote after a free demo, pay on approval, 10-day post-launch guarantee. Third-party costs (Vapi/Twilio minutes, API usage, hosting, licences) are billed at cost and are not included.
- AI Voice Receptionist / Voice AI Agent: from $990 setup + $199/month care (call minutes at cost)
- Single n8n / Make / Zapier workflow: from $390
- Multi-workflow automation system (3-5 workflows): from $1,490
- AI Chatbot / RAG chatbot: from $790
- WhatsApp automation: from $490
- MCP server development: from $990
- AI Product / SaaS MVP (vibe coding, Claude Code): from $1,990
- Vibe coded app fix and rescue: from $390
- Power BI dashboard (single source): from $490; multi-source with data modelling: from $1,490
- Excel automation and data cleaning: from $190
- WordPress website: from $750
- WooCommerce store: from $990
- Monthly care and optimisation retainer: from $199/month
- Hourly consulting: $40/hour

[ALL 15 SERVICES]
1. AI Product Engineering & AI SaaS MVPs (/services/ai-product-engineering/)
2. Vibe Coding Developer & App Rescue (/services/vibe-coding-engineering/)
3. Agentic Workflow Automation with n8n, Make, Zapier (/services/workflow-automation-n8n/)
4. Agentic AI Developer (/services/agentic-ai-applications/)
5. Voice AI Agents & AI Receptionists (/services/ai-voice-agents/)
6. AI Chatbots & RAG Systems (/services/ai-chatbots-rag/)
7. WhatsApp Automation (/services/whatsapp-automation/)
8. Custom MCP Server Development (/services/mcp-server-development/)
9. AI Engineering & LLM Integration (/services/ai-engineering/)
10. Data Analytics & Power BI Dashboards (/services/data-analytics-power-bi/)
11. Excel Automation & Data Cleaning (/services/excel-automation-data-cleaning/)
12. Data Science & Machine Learning (/services/data-science/)
13. Custom WordPress Development (/services/custom-wordpress-development/)
14. WooCommerce Store Development (/services/woocommerce-systems-architecture/)
15. White Label WordPress & AI Partner for Agencies (/services/white-label-agency-automation/)

[CONTACT & FREE DEMO]
- Free Demo: https://sheharyarsiraj.com/free-demo/
- Pricing Page: https://sheharyarsiraj.com/pricing/
- Email: sheharyar@sheharyarsiraj.com
- WhatsApp: +92 313 2080033
- Verified numbers: 5+ years experience, 3-month data analytics internship, 1,200+ WordPress projects, 20 n8n automation projects (manual workload cut by 30 to 60 percent).`;

function buildGeminiContents(history, currentQuery) {
  const contents = [];
  const rawItems = history
    .filter((m) => (m.text || m.content) && (m.text || m.content).trim())
    .map((m) => ({
      role: m.sender === 'user' || m.role === 'user' ? 'user' : 'model',
      text: (m.text || m.content).trim()
    }));

  const firstUserIdx = rawItems.findIndex((item) => item.role === 'user');
  const validItems = firstUserIdx >= 0 ? rawItems.slice(firstUserIdx) : [];

  for (const item of validItems) {
    if (contents.length === 0) {
      if (item.role === 'user') {
        contents.push({ role: 'user', parts: [{ text: item.text }] });
      }
    } else {
      const prev = contents[contents.length - 1];
      if (prev.role === item.role) {
        prev.parts[0].text += `\n${item.text}`;
      } else {
        contents.push({ role: item.role, parts: [{ text: item.text }] });
      }
    }
  }

  if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
    contents[contents.length - 1].parts[0].text += `\n${currentQuery.trim()}`;
  } else {
    contents.push({ role: 'user', parts: [{ text: currentQuery.trim() }] });
  }

  return contents;
}

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const message = body.message || '';
    const history = Array.isArray(body.history) ? body.history : (Array.isArray(body.messages) ? body.messages : []);
    const isVoice = Boolean(body.isVoice);

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const userQuery = message.trim();
    const lowerQuery = userQuery.toLowerCase();

    // 1. Guardrail Scope Check
    const restrictedKeywords = [
      'weather forecast', 'politics in', 'sports score', 'recipe for', 
      'crypto trading signal', 'astrology horoscope', 'essay homework', 'dating advice'
    ];

    for (const forbidden of restrictedKeywords) {
      if (lowerQuery.includes(forbidden)) {
        return res.status(200).json({
          reply: "Let me note that down so Sheharyar can review it personally on your call. I specialize in Sheharyar Siraj's technical portfolio, custom WordPress systems, AI voice agents, and business automation pipelines. How can I assist you with your project scoping today?",
          isOutOfScope: true,
          action: {
            type: 'whatsapp',
            label: 'Connect on WhatsApp (+92 313 2080033)',
            url: 'https://wa.me/923132080033'
          }
        });
      }
    }

    // 2. Check for API Keys
    const geminiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY;

    // 3. Try Google Gemini API with sanitized contents array
    if (geminiKey) {
      const geminiContents = buildGeminiContents(history, userQuery);
      const models = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash'];

      for (const model of models) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 6500);

          const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`;
          const geminiRes = await fetch(geminiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }]
              },
              contents: geminiContents,
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: isVoice ? 150 : 380,
                topP: 0.95
              }
            })
          });

          clearTimeout(timeoutId);

          if (geminiRes.ok) {
            const geminiData = await geminiRes.json();
            let replyText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
            if (replyText && replyText.trim()) {
              replyText = replyText.trim().replace(/[\u2013\u2014]/g, ' - ');
              return res.status(200).json({
                reply: replyText,
                source: `Google Gemini (${model}) Grounded AI`,
                isOutOfScope: false,
                action: {
                  type: 'whatsapp',
                  label: 'Connect with Sheharyar on WhatsApp',
                  url: 'https://wa.me/923132080033'
                }
              });
            }
          }
        } catch (geminiErr) {
          console.warn(`Gemini (${model}) dispatch notice:`, geminiErr.message);
        }
      }
    }

    // 4. Try OpenAI API (GPT-4o-mini)
    if (openaiKey) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6500);

        const openAiMessages = [
          { role: 'system', content: SYSTEM_PROMPT },
          ...history.slice(-6).map((m) => ({
            role: m.sender === 'user' || m.role === 'user' ? 'user' : 'assistant',
            content: m.text || m.content || ''
          })).filter(m => m.content.trim()),
          { role: 'user', content: userQuery }
        ];

        const openAiRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: openAiMessages,
            temperature: 0.4,
            max_tokens: isVoice ? 150 : 380
          })
        });

        clearTimeout(timeoutId);

        if (openAiRes.ok) {
          const openAiData = await openAiRes.json();
          let replyText = openAiData.choices?.[0]?.message?.content;
          if (replyText && replyText.trim()) {
            replyText = replyText.trim().replace(/[\u2013\u2014]/g, ' - ');
            return res.status(200).json({
              reply: replyText,
              source: 'OpenAI GPT-4o-mini RAG',
              isOutOfScope: false,
              action: {
                type: 'whatsapp',
                label: 'Connect with Sheharyar on WhatsApp',
                url: 'https://wa.me/923132080033'
              }
            });
          }
        }
      } catch (openAiErr) {
        console.warn('OpenAI dispatch error:', openAiErr.message);
      }
    }

    // 5. Intelligent Grounded Fallback Brain (Anti-CV Guardrails, 2-3 Sentence Brevity, Fuzzy Intent Mapping)
    const isUrdu = /\b(kya|kaise|kese|karun|karo|batao|batayein|chahiye|kitna|kitne|paise|kharcha|rabta|rabtah|hain|hai|mujhe|mera|meri|kahan|kidhar|banani|banwana|krna|krte|ho|ap|aap|bhi|aur|kaam|banao|dijiye|theek|acha|shukriya|zaroorat|karna|shuru)\b/i.test(userQuery);
    const clean = lowerQuery;

    let reply = '';
    let isSalesIntent = false;

    // Direct Buying Intent / Explicit Scoping Request
    const directBuyingTriggers = [
      'i want this', 'i want to hire you', 'i want to hire', 'hire you', 'hire sheharyar',
      'can you do this for me', 'can you build this for me', 'can you do this', 'can you build this',
      'can you help me with this', "let's start", 'lets start', 'how much does it cost',
      'how much is it', 'how much will it cost', 'how much do you charge', 'what are your rates',
      'what is the price', 'i am interested', 'im interested', 'want to work with you',
      "let's work together", 'lets work together', 'sign me up', 'start a project', 'start project',
      'send me a proposal', 'send me a quote', 'book a call', 'schedule a call', "let's do this",
      'lets do this', "let's get started", 'lets get started', 'ready to start', 'kaam shuru karna hai'
    ];

    if (directBuyingTriggers.some(t => clean.includes(t))) {
      isSalesIntent = true;
      if (isUrdu) {
        reply = isVoice
          ? "Hum aapke sath yeh project build karne ke liye bilkul tayyar hain! Main Sheharyar se aapki requirements review karwa kar 2 ghante mein tailored plan bhijwa sakta hoon. Aapka email aur WhatsApp number kya hai?"
          : "Hum aapke sath yeh project build karne ke liye bilkul tayyar hain! Main Sheharyar se aapki requirements review karwa kar 2 ghante mein tailored plan bhijwa sakta hoon. Aap details neeche form mein darj kar sakte hain ya direct WhatsApp (+92 313 2080033) par rabta kar sakte hain.";
      } else {
        reply = isVoice
          ? "We would love to help you build this! I can have Sheharyar review your requirements and send a tailored plan within 2 hours. What is the best email address and phone number to reach you?"
          : "We would love to help you build this! I can have Sheharyar review your requirements and send a tailored plan within 2 hours. What is the best email address and phone number to send the project roadmap to?\n\nPlease enter your details below or connect directly with Sheharyar on WhatsApp (+92 313 2080033).";
      }
    }
    // Small Talk: "how are you" / "how's it going"
    else if (clean.includes('how are you') || clean.includes("how're you") || clean.includes("how is it going") || clean.includes("how's it going") || clean.includes('hows it going') || clean.includes('kaise ho') || clean.includes('kese ho') || clean.includes('kya hal')) {
      reply = isVoice
        ? "I'm doing great, thanks for asking! This is Zack, assistant to Sheharyar Siraj. How can I assist you with your project today?"
        : "I'm doing great, thanks for asking! I am Zack, Executive Assistant to Sheharyar Siraj. Sheharyar is currently heading active client sprints, while I manage his technical inquiries and project scoping. What kind of project are you exploring today?";
    }
    // Small Talk: "who built you" / "who are you" (Strict Anti-CV: No degrees or CV dump)
    else if (clean.includes('who built you') || clean.includes('who made you') || clean.includes('who created you') || clean.includes('who are you') || clean.includes('who is zack') || clean.includes('kis ne banaya')) {
      reply = isVoice
        ? "I am Zack, Executive Assistant to Sheharyar Siraj. Sheharyar is in an engineering session at the moment, while I manage his technical inquiries and project scoping. How can I assist you today?"
        : "I am Zack, Executive Assistant and Technical Solutions Manager for Sheharyar Siraj. Sheharyar is currently heading active client engineering sprints, while I manage his technical inquiries, project qualification, and calendar. What brings you to us today?";
    }
    // Small Talk: "what's up" / "sup"
    else if (clean === "what's up" || clean === "whats up" || clean === "sup" || clean.includes('kya chal raha')) {
      reply = isVoice
        ? "Not much, just managing engineering sprints and scoping client architectures! What kind of project are you exploring today?"
        : "Not much, just managing client engineering sprints and technical scoping! What kind of project or system are you looking to build?";
    }
    // Small Talk: gratitude
    else if (clean.includes('thank you') || clean.includes('thanks') || clean.includes('shukriya')) {
      reply = isVoice
        ? "You're very welcome! Let me know if you want to review starting prices or request a free demo on WhatsApp."
        : "You're very welcome! Feel free to check starting prices at sheharyarsiraj.com/pricing/ or request a free demo via sheharyarsiraj.com/free-demo/ or WhatsApp (+92 313 2080033).";
    }
    // Greetings
    else if (clean === 'hi' || clean === 'hello' || clean === 'hey' || clean.startsWith('hey ') || clean.startsWith('hello ') || clean === 'salam' || clean === 'assalam') {
      reply = isVoice
        ? "Hi, thanks for reaching out! This is Zack, assistant to Sheharyar Siraj, AI Product Engineer, Agentic Workflow Architect and Data Analyst. How can I help with your project today?"
        : "Hello! I am Zack, assistant to Sheharyar Siraj (AI Product Engineer, Agentic Workflow Architect & Data Analyst). Ask me about services, starting prices, or how to get a free demo.";
    }
    // Pricing intent
    else if (clean.includes('price') || clean.includes('pricing') || clean.includes('cost') || clean.includes('rate') || clean.includes('how much') || clean.includes('kitne') || clean.includes('kitna')) {
      reply = isVoice
        ? "Starting prices in USD are: Excel automation from $190, single n8n workflow or vibe coded app fix from $390, Power BI single-source or WhatsApp automation from $490, WordPress site from $750, RAG chatbot from $790, AI receptionist, MCP server, or WooCommerce store from $990, multi-workflow or multi-source Power BI from $1,490, and AI SaaS MVP from $1,990. Monthly care starts from $199 per month and consulting is $40 per hour. Free demo first, pay on approval, 10-day guarantee, and third-party usage is billed at cost."
        : "Starting prices in USD (final fixed quote after a free demo, pay on approval, 10-day guarantee):\n\n• **AI Product**: SaaS MVP from $1,990 | Vibe coded fix/rescue from $390\n• **Agentic & AI**: Voice receptionist from $990 + $199/mo | Single n8n/Make/Zapier from $390 | 3-5 workflows from $1,490 | RAG chatbot from $790 | WhatsApp from $490 | MCP server from $990\n• **Data & Web**: Power BI single from $490 (multi-source from $1,490) | Excel automation from $190 | WordPress from $750 | WooCommerce from $990 | Care from $199/mo | Consulting $40/hour\n\nThird-party costs (Vapi/Twilio minutes, API usage, hosting, licences) are billed at cost. See sheharyarsiraj.com/pricing/ or request a free demo at sheharyarsiraj.com/free-demo/.";
    }
    // Explicit Credentials Check (ONLY volunteer credentials when explicitly asked)
    else if (clean.includes('qualification') || clean.includes('credential') || clean.includes('certification') || clean.includes('why should i trust') || clean.includes('degree') || clean.includes('diploma')) {
      reply = isVoice
        ? "Sheharyar has 5+ years of commercial experience, a 3-month data analytics internship, 1,200+ WordPress projects, 20 n8n automation projects, and 10 verified credentials mirrored on sheharyarsiraj.com including Cisco CyberOps Associate, Google Cloud Vertex AI, and Anthropic AI Fluency. Would you like to request a free demo?"
        : "Sheharyar has 5+ years of commercial experience, a 3-month data analytics internship, 1,200+ WordPress projects, 20 n8n automation projects, and 10 verified credentials mirrored on sheharyarsiraj.com/certifications/ (Cisco Networking Academy, Cisco CyberOps Associate, Google Cloud Vertex AI, Anthropic AI Fluency, SSUET IoT, and Virtual University BBIT).\n\nWould you like to review case studies or request a free demo at sheharyarsiraj.com/free-demo/?";
    }
    // Identity: "Who is Sheharyar?" (Strict Anti-CV Rule: No CV dump)
    else if (clean.includes('who is sheharyar') || clean.includes('about sheharyar') || clean.includes('kon hai sheharyar') || clean === 'who is he' || clean.includes('tell me about sheharyar')) {
      reply = isVoice
        ? "Sheharyar Siraj is an AI Product Engineer, Agentic Workflow Architect and Data Analyst based in Karachi, Pakistan, open to remote work worldwide and relocation to Dubai, UAE. He builds AI SaaS MVPs, n8n workflows, voice AI receptionists, RAG chatbots, MCP servers, Power BI dashboards, Excel automation, and WordPress sites. What kind of project are you looking to build?"
        : "Sheharyar Siraj is an AI Product Engineer, Agentic Workflow Architect & Data Analyst based in Karachi, Pakistan (open to remote work worldwide and relocation to Dubai, UAE).\n\nHe builds AI products, agentic workflows, voice AI receptionists, Power BI dashboards, Excel automation, and WordPress sites with free demo first and pay on approval.\n\nWhat kind of project are you looking to build?";
    }
    // Semantic Intent: WhatsApp automation
    else if (clean.includes('whatsapp')) {
      reply = isVoice
        ? "Yes, Sheharyar builds WhatsApp AI automation using the official WhatsApp Business API and n8n for clinics, salons, and real estate leads, starting from $490. It handles instant replies, booking, and reminders with human handoff. Would you like a free demo?"
        : "Yes, Sheharyar builds WhatsApp AI automation using the official WhatsApp Business API and n8n for clinics, salons, and real estate leads, starting from **$490**.\n\nIncludes instant replies, appointment booking, follow-up reminders, CRM logging, and human takeover.\n\nWould you like to request a free demo at sheharyarsiraj.com/free-demo/?";
    }
    // Semantic Intent: MCP Server
    else if (clean.includes('mcp') || clean.includes('model context protocol')) {
      reply = isVoice
        ? "Yes, Sheharyar builds custom MCP servers in TypeScript or Python starting from $990 to connect your APIs, CRMs, WordPress sites, and SQL databases safely to Claude and ChatGPT. Which system do you want to connect?"
        : "Yes, Sheharyar offers custom MCP server development starting from **$990** to connect APIs, CRMs, WordPress sites, and SQL databases safely to Claude and ChatGPT with strict schemas and read-only safety options.\n\nWhich tool or database do you want to connect?";
    }
    // Semantic Intent: AI Product / SaaS MVP / Vibe Coding
    else if (clean.includes('saas') || clean.includes('mvp') || clean.includes('vibe coding') || clean.includes('claude code') || clean.includes('lovable') || clean.includes('cursor')) {
      reply = isVoice
        ? "Yes, Sheharyar builds AI SaaS MVPs with React, TypeScript, Python, and Claude Code starting from $1,990, and fixes or launches stalled vibe coded apps from $390, including Lovable to WordPress conversions. Are you starting a new MVP or fixing an existing build?"
        : "Yes, Sheharyar builds AI Product / SaaS MVPs with Claude Code and vibe coding from **$1,990**, and handles vibe coded app fix and rescue (including Lovable to WordPress) from **$390**.\n\nAre you starting a new MVP or finishing an existing prototype?";
    }
    // Semantic Intent 1: Website / Web page / Blog / Portfolio / Online presence
    else if (clean.includes('website') || clean.includes('web page') || clean.includes('webpage') || clean.includes('blog') || clean.includes('portfolio') || clean.includes('online presence') || clean.includes('web design') || clean.includes('landing page')) {
      reply = isVoice
        ? "Yes, Sheharyar builds custom WordPress websites starting from $750, backed by 1,200+ WordPress projects, with optional AI chatbot and n8n automation add-ons. Are you building a new website or upgrading an existing one?"
        : "Yes, Sheharyar builds custom WordPress websites starting from **$750** (1,200+ WordPress projects delivered), with clean layouts and optional AI chatbot or n8n automation add-ons.\n\nAre you building a new website or upgrading an existing one?";
    }
    // Semantic Intent 2: Excel / Sheets / Numbers / Reporting / Dashboard / Power BI
    else if (clean.includes('excel') || clean.includes('sheet') || clean.includes('spreadsheet') || clean.includes('data cleaning') || clean.includes('pdf to excel') || clean.includes('reporting') || clean.includes('dashboard') || clean.includes('power bi') || clean.includes('powerbi') || clean.includes('pivot')) {
      reply = isVoice
        ? "Yes, Sheharyar handles Excel automation, Excel data cleaning, and PDF to Excel starting from $190, single-source Power BI dashboards from $490, and multi-source dashboards with data modelling from $1,490. What files or KPIs are you working with?"
        : "Yes, Sheharyar covers Excel automation and data cleaning (including PDF to Excel) from **$190**, single-source Power BI dashboards from **$490**, and multi-source dashboards with data modelling from **$1,490**.\n\nWhat spreadsheets or KPIs do you want cleaned or automated?";
    }
    // Semantic Intent 3: Online store / Shop / Selling online / Ecommerce / Payments
    else if (clean.includes('online store') || clean.includes('store') || clean.includes('shop') || clean.includes('selling online') || clean.includes('ecommerce') || clean.includes('e-commerce') || clean.includes('woocommerce') || clean.includes('checkout') || clean.includes('stripe')) {
      reply = isVoice
        ? "Yes, Sheharyar builds WooCommerce stores starting from $990 with payment gateways, shipping rules, speed cleanup, and optional AI chatbot or n8n order automation. Are you launching a new store or upgrading an existing one?"
        : "Yes, Sheharyar builds WooCommerce stores starting from **$990** covering setup, payment gateways, shipping rules, speed cleanup, and optional AI chatbot or n8n order sync.\n\nAre you launching a new store or improving an existing one?";
    }
    // Semantic Intent 4: Phone bot / Calling / Voice assistant / Receptionist / Automated calls
    else if (clean.includes('phone bot') || clean.includes('phone agent') || clean.includes('calling') || clean.includes('voice assistant') || clean.includes('receptionist') || clean.includes('telephony') || clean.includes('vapi') || clean.includes('retell') || clean.includes('voice bot')) {
      reply = isVoice
        ? "Yes, Sheharyar builds 24/7 AI voice receptionists with Vapi, Retell, and Twilio starting from $990 setup plus $199 per month care, with call minutes billed at cost. They answer calls, book calendars, and transfer urgent callers to staff. Would you like a free demo call?"
        : "Yes, Sheharyar builds AI voice receptionists with Vapi, Retell, and Twilio starting from **$990 setup + $199/month care** (call minutes billed at cost).\n\nIdeal for dental clinics, salons, and real estate teams needing 24/7 call answering and calendar booking.\n\nWould you like to request a free demo?";
    }
    // Semantic Intent 5: Automation / Zapier / Connect apps / Sync data / Workflows
    else if (clean.includes('automation') || clean.includes('automate') || clean.includes('zapier') || clean.includes('connect apps') || clean.includes('sync data') || clean.includes('workflows') || clean.includes('workflow') || clean.includes('n8n') || clean.includes('make.com')) {
      reply = isVoice
        ? "Yes, Sheharyar delivers n8n, Make.com, and Zapier automation starting from $390 for a single workflow and $1,490 for 3 to 5 connected workflows. Across 20 n8n projects, manual workload drops by 30 to 60 percent. Which tools do you want to connect?"
        : "Yes, Sheharyar delivers n8n, Make.com, and Zapier automation starting from **$390** (single workflow) and **$1,490** (3 to 5 connected workflows), with 20 n8n automation projects completed.\n\nWhich tools or manual tasks would you like to automate?";
    }
    // Semantic Intent 6: Machine learning / AI model / Data science
    else if (clean.includes('machine learning') || clean.includes('ai model') || clean.includes('data science') || clean.includes('forecasting') || clean.includes('churn')) {
      reply = isVoice
        ? "Yes, Sheharyar builds Python data science models for churn prediction, forecasting, and analytics starting from $1,490, with consulting available at $40 per hour. What dataset or outcome are you targeting?"
        : "Yes, Sheharyar delivers Python data science and analytics (churn prediction, forecasting, multi-source modelling) starting from **$1,490**, or hourly consulting at **$40/hour**.\n\nWhat dataset or business outcome are you targeting?";
    }
    // Semantic Intent 7: Agency / White-label / Subcontracting / Partner
    else if (clean.includes('agency') || clean.includes('white-label') || clean.includes('whitelabel') || clean.includes('subcontracting') || clean.includes('dev partner') || clean.includes('retainer')) {
      reply = isVoice
        ? "Yes, Sheharyar works as a white label WordPress and AI automation partner under NDA for agencies, with single n8n workflows from $390, WordPress sites from $750, monthly care from $199 per month, and consulting at $40 per hour. What client work do you need help delivering?"
        : "Yes, Sheharyar works as a white label WordPress and AI automation partner under NDA for agencies (single n8n workflow from **$390**, WordPress from **$750**, monthly care from **$199/month**, consulting **$40/hour**).\n\nWhat client work does your agency need built?";
    }
    // General Services Query
    else if (clean.includes('services') || clean.includes('what do you do') || clean.includes('what can you do') || clean.includes('what services') || clean.includes('kya karte ho') || clean.includes('kya kaam')) {
      reply = isVoice
        ? "Sheharyar works across three core pillars: AI Product Engineering like SaaS MVPs and vibe coding, Agentic Workflow Automation like n8n, AI voice receptionists, RAG chatbots, WhatsApp, and MCP servers, and Data Analytics like Power BI dashboards, SQL, and Excel automation, plus WordPress and WooCommerce. Which area fits your project?"
        : "Sheharyar works across three core pillars plus WordPress:\n\n• **AI Product Engineer**: AI SaaS MVPs (from $1,990), Vibe coding fix & rescue (from $390)\n• **Agentic Workflow Architect**: n8n/Make/Zapier (from $390), AI voice receptionist (from $990 + $199/mo), RAG chatbots (from $790), WhatsApp automation (from $490), MCP servers (from $990)\n• **Data Analyst**: Power BI dashboards (from $490 / $1,490), Excel automation & data cleaning (from $190), Data Science\n• **WordPress & WooCommerce**: WordPress sites (from $750), WooCommerce stores (from $990), White label agency partner\n\nSee all starting prices at sheharyarsiraj.com/pricing/ or request a free demo at sheharyarsiraj.com/free-demo/.";
    }
    // General Default Fallback
    else {
      reply = isVoice
        ? "I can help with Sheharyar's services, starting prices, or setting up a free demo. You can email sheharyar@sheharyarsiraj.com or message on WhatsApp at +92 313 2080033. What are you looking to build?"
        : "I can help with Sheharyar's services, starting prices, or setting up a free demo at sheharyarsiraj.com/free-demo/. You can also email **sheharyar@sheharyarsiraj.com** or message on WhatsApp (+92 313 2080033). What are you looking to build?";
    }

    return res.status(200).json({
      reply,
      source: 'Verified Grounded Architectural Knowledge Base',
      isOutOfScope: false,
      showLeadForm: isSalesIntent,
      action: {
        type: 'whatsapp',
        label: 'Message Sheharyar Directly on WhatsApp (+92 313 2080033)',
        url: 'https://wa.me/923132080033'
      }
    });

  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
