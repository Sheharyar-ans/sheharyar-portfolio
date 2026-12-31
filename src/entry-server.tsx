import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { OPTIMIZED_SUB_SERVICES, OPTIMIZED_WHITE_LABEL, OPTIMIZED_LOCATIONS } from './data/optimizedServices';
import { TOOLS_TAXONOMY, NOINDEX_TOOL_SLUGS } from './data/toolsData';
import { BLOG_POSTS } from './data/blogData';
import { ARCHITECTURE_GUIDES } from './data/architectureData';
import { ARCADE_GAMES_CATALOG } from './data/arcadeGamesCatalog';
import {
  WORK_CATEGORIES,
  getPublishedWorkPages,
  getWorkCategory,
  getWorkItem,
} from './data/workCatalog';
import { generateSchemaGraph } from './utils/schemaGenerator';

export const ROUTES = [
  '/',
  '/services/',
  '/services/ai-product-engineering/',
  '/services/mcp-server-development/',
  '/services/whatsapp-automation/',
  '/services/excel-automation-data-cleaning/',
  '/services/data-analytics-power-bi/',
  '/services/data-science/',
  '/services/workflow-automation-n8n/',
  '/services/ai-voice-agents/',
  '/services/ai-chatbots-rag/',
  '/services/agentic-ai-applications/',
  '/services/ai-engineering/',
  '/services/vibe-coding-engineering/',
  '/services/custom-wordpress-development/',
  '/services/woocommerce-systems-architecture/',
  '/services/white-label-agency-automation/',
  '/white-label/marketing-agencies/',
  '/white-label/seo-agencies/',
  '/locations/',
  '/locations/dubai/',
  '/locations/usa/',
  '/locations/uk/',
  '/locations/canada/',
  '/locations/australia/',
  '/free-demo/',
  '/pricing/',
  '/work/',
  ...WORK_CATEGORIES.map((c) => `/work/${c.slug}/`),
  ...getPublishedWorkPages().map((it) => `/work/${it.category}/${it.slug}/`),
  '/case-studies/',
  '/tools/',
  '/tools/local-schema-generator/',
  '/tools/wordpress-database-bloat-estimator/',
  '/tools/wordpress-cpt-code-exporter/',
  '/tools/wordpress-plugin-boilerplate-generator/',
  '/tools/voice-agent-roi-calculator/',
  '/tools/ai-voice-prompt-designer/',
  '/tools/webhook-payload-tester/',
  '/tools/n8n-error-handler-generator/',
  '/tools/rag-context-token-calculator/',
  '/tools/llm-seo-meta-generator/',
  '/tools/woocommerce-seo-sku-auditor/',
  '/tools/local-seo-nap-auditor/',
  '/blog/',
  ...BLOG_POSTS.map((p) => `/blog/${p.slug}/`),
  '/architecture/deterministic-ai-agent-runtimes/',
  '/architecture/sub-500ms-voice-ai-sip-telephony/',
  '/code-arcade/',
  ...ARCADE_GAMES_CATALOG.map((g) => `/code-arcade/${g.slug}/`),
  '/about/',
  '/certifications/',
  '/contact/',
  '/freelancer-in-pakistan/',
  '/privacy-policy/',
  '/terms/',
];

export function getRouteMetadata(url: string) {
  const cleanUrl = url.endsWith('/') && url.length > 1 ? routeClean(url) : url;
  const schema = generateSchemaGraph(cleanUrl);

  if (cleanUrl === '' || cleanUrl === '/') {
    return {
      title: 'Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst',
      description: 'AI agent developer & data analyst: agentic workflows, voice AI agents, RAG chatbots, n8n, vibe coding, Power BI dashboards, SQL & Excel automation.',
      canonical: 'https://sheharyarsiraj.com/',
      schema,
    };
  }

  if (cleanUrl === '/free-demo') {
    return {
      title: 'Free AI Automation Demo | Sheharyar Siraj',
      description: 'Request a free AI automation demo for your business. See a working Power BI dashboard, n8n workflow, AI receptionist, or WordPress sample before you pay.',
      canonical: 'https://sheharyarsiraj.com/free-demo/',
      schema,
    };
  }

  if (cleanUrl === '/pricing') {
    return {
      title: 'AI Automation, Voice AI and Data Analytics Pricing | Sheharyar Siraj',
      description: 'Transparent USD starting prices for AI voice receptionists, n8n workflows, RAG chatbots, SaaS MVPs, Power BI dashboards, Excel automation, and WordPress. Free demo first, pay on approval.',
      canonical: 'https://sheharyarsiraj.com/pricing/',
      schema,
    };
  }

  if (cleanUrl === '/services') {
    return {
      title: 'AI Product Engineering, Agentic Automation & Data Analytics Services | Sheharyar Siraj',
      description: 'AI product engineering, agentic workflow automation, voice AI receptionists, RAG chatbots, MCP servers, WhatsApp automation, Power BI dashboards, SQL, Excel automation, and WordPress services.',
      canonical: 'https://sheharyarsiraj.com/services/',
      schema,
    };
  }

  if (cleanUrl === '/locations') {
    return {
      title: 'Locations: Dubai, US, UK, Canada & Australia | Sheharyar',
      description: 'Remote data analyst, AI automation developer, and WordPress developer serving Dubai, United States, United Kingdom, Canada, and Australia.',
      canonical: 'https://sheharyarsiraj.com/locations/',
      schema,
    };
  }

  if (cleanUrl.startsWith('/services/')) {
    const slug = cleanUrl.replace('/services/', '');
    const service = OPTIMIZED_SUB_SERVICES[slug];
    if (service) {
      return {
        title: service.metaTitle,
        description: service.metaDescription,
        canonical: `https://sheharyarsiraj.com/services/${service.slug}/`,
        schema,
      };
    }
  }

  if (cleanUrl.startsWith('/white-label/')) {
    const slug = cleanUrl.replace('/white-label/', '');
    const portal = OPTIMIZED_WHITE_LABEL[slug];
    if (portal) {
      return {
        title: portal.metaTitle,
        description: portal.metaDescription,
        canonical: `https://sheharyarsiraj.com/white-label/${portal.slug}/`,
        schema,
      };
    }
  }

  if (cleanUrl.startsWith('/locations/')) {
    const slug = cleanUrl.replace('/locations/', '');
    const loc = OPTIMIZED_LOCATIONS[slug];
    if (loc) {
      return {
        title: loc.metaTitle,
        description: loc.metaDescription,
        canonical: `https://sheharyarsiraj.com/locations/${loc.slug}/`,
        schema,
      };
    }
  }

  if (cleanUrl.startsWith('/architecture/')) {
    const slug = cleanUrl.replace('/architecture/', '');
    const guide = ARCHITECTURE_GUIDES[slug];
    if (guide) {
      return {
        title: guide.metaTitle,
        description: guide.metaDescription,
        canonical: guide.canonicalUrl,
        schema,
      };
    }
  }

  if (cleanUrl === '/work') {
    return {
      title: 'Work Portfolio: SaaS, n8n, Dashboards & Sites | Sheharyar',
      description: 'Browse SaaS product builds, real n8n workflow diagrams, Power BI dashboards, Python data science projects, and WordPress sites with honest labels.',
      canonical: 'https://sheharyarsiraj.com/work/',
      schema,
    };
  }

  if (cleanUrl.startsWith('/work/')) {
    const parts = cleanUrl.replace('/work/', '').split('/').filter(Boolean);
    if (parts.length === 1) {
      const cat = getWorkCategory(parts[0]);
      if (cat) {
        return {
          title: cat.metaTitle,
          description: cat.metaDescription,
          canonical: `https://sheharyarsiraj.com/work/${cat.slug}/`,
          schema,
        };
      }
    } else if (parts.length === 2) {
      const item = getWorkItem(parts[0], parts[1]);
      if (item) {
        return {
          title: item.metaTitle,
          description: item.metaDescription,
          canonical: `https://sheharyarsiraj.com/work/${item.category}/${item.slug}/`,
          image: `https://sheharyarsiraj.com${item.image}`,
          schema,
        };
      }
    }
  }

  if (cleanUrl === '/case-studies') {
    return {
      title: 'Work, Dashboards & Sample Builds | Sheharyar Siraj',
      description: 'Power BI dashboards, n8n automations, Python data science projects, and WordPress builds with honest sample labels. Get a free demo.',
      canonical: 'https://sheharyarsiraj.com/case-studies/',
      schema,
    };
  }

  if (cleanUrl === '/tools') {
    return {
      title: 'Free WordPress, n8n & AI Tools | Sheharyar Siraj',
      description: 'Free practical tools for WordPress speed, n8n error handling, webhook testing, RAG token sizing, and AI voice ROI.',
      canonical: 'https://sheharyarsiraj.com/tools/',
      schema,
    };
  }

  if (cleanUrl.startsWith('/tools/')) {
    const slug = cleanUrl.replace('/tools/', '');
    const tool = TOOLS_TAXONOMY[slug];
    const isNoindex = NOINDEX_TOOL_SLUGS.has(slug);
    if (tool) {
      return {
        title: `${tool.name} | Sheharyar Siraj`,
        description: tool.shortDescription,
        canonical: `https://sheharyarsiraj.com/tools/${tool.slug}/`,
        schema,
        noindex: isNoindex,
      };
    }
    return {
      title: 'Tool Utility | Sheharyar Siraj',
      description: 'Free developer utility by Sheharyar Siraj.',
      canonical: `https://sheharyarsiraj.com/tools/${slug}/`,
      schema,
      noindex: isNoindex,
    };
  }

  if (cleanUrl === '/blog') {
    return {
      title: 'AI Agents, n8n Automation, Power BI & Data Analytics Guides | Sheharyar Siraj',
      description: 'Practical guides on AI agents, n8n vs Zapier vs Make, WhatsApp AI chatbots, AI receptionists, Power BI dashboards, Excel automation, and WordPress costs.',
      canonical: 'https://sheharyarsiraj.com/blog/',
      schema,
    };
  }

  if (cleanUrl.startsWith('/blog/')) {
    const slug = cleanUrl.replace('/blog/', '');
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      const blogSchemaGraph =
        post.faqs && post.faqs.length > 0
          ? {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'BlogPosting',
                  '@id': `https://sheharyarsiraj.com/blog/${post.slug}/#article`,
                  url: `https://sheharyarsiraj.com/blog/${post.slug}/`,
                  headline: post.title,
                  description: post.metaDescription,
                  datePublished: `${post.publishedDate}T09:00:00+05:00`,
                  dateModified: `${post.updatedDate}T12:00:00+05:00`,
                  inLanguage: 'en-US',
                  mainEntityOfPage: `https://sheharyarsiraj.com/blog/${post.slug}/`,
                  image: `https://sheharyarsiraj.com${post.featuredImage}`,
                  author: { '@type': 'Person', '@id': 'https://sheharyarsiraj.com/#person', name: post.author.name },
                  publisher: { '@type': 'ProfessionalService', '@id': 'https://sheharyarsiraj.com/#business', name: 'Sheharyar Siraj' },
                },
                {
                  '@type': 'FAQPage',
                  '@id': `https://sheharyarsiraj.com/blog/${post.slug}/#faq`,
                  mainEntity: post.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                  })),
                },
              ],
            }
          : schema;

      return {
        title: post.seoTitle,
        description: post.metaDescription,
        canonical: `https://sheharyarsiraj.com/blog/${post.slug}/`,
        image: `https://sheharyarsiraj.com${post.featuredImage}`,
        schema: blogSchemaGraph,
      };
    }
  }

  if (cleanUrl === '/code-arcade' || cleanUrl.startsWith('/code-arcade/')) {
    return {
      title: 'Code Arcade | Sheharyar Siraj',
      description: 'Interactive coding demos.',
      canonical: `https://sheharyarsiraj.com${cleanUrl}/`,
      schema,
      noindex: true,
    };
  }

  if (cleanUrl === '/about') {
    return {
      title: 'About Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst',
      description: 'AI Product Engineer, Agentic Workflow Architect & Data Analyst delivering AI products, agentic workflows, voice AI agents, Power BI dashboards, SQL reporting, and Excel automation.',
      canonical: 'https://sheharyarsiraj.com/about/',
      schema,
    };
  }

  if (cleanUrl === '/certifications') {
    return {
      title: 'Verified Certifications & Credentials | Sheharyar Siraj',
      description: 'Verified credentials mirrored on sheharyarsiraj.com: Cisco Networking Academy, Cisco CyberOps Associate, Google Cloud Vertex AI, Anthropic AI Fluency, AI for App Building and Data Analysis, SSUET IoT, and Virtual University BBIT.',
      canonical: 'https://sheharyarsiraj.com/certifications/',
      schema,
    };
  }

  if (cleanUrl === '/contact') {
    return {
      title: 'Contact Sheharyar Siraj | Get a Free Demo',
      description: 'Email sheharyar@sheharyarsiraj.com or request a free demo for Power BI, n8n automation, AI receptionists, or WordPress work.',
      canonical: 'https://sheharyarsiraj.com/contact/',
      schema,
    };
  }

  if (cleanUrl === '/freelancer-in-pakistan') {
    return {
      title: 'Freelancer in Pakistan | Data, AI & WordPress',
      description: 'Remote data analyst, AI automation developer, and WordPress developer in Karachi, Pakistan serving US, UK, Dubai, Canada, and Australia.',
      canonical: 'https://sheharyarsiraj.com/freelancer-in-pakistan/',
      schema,
    };
  }

  if (cleanUrl === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Sheharyar Siraj',
      description: 'Privacy policy covering form submissions, project confidentiality, and client data handling.',
      canonical: 'https://sheharyarsiraj.com/privacy-policy/',
      schema,
    };
  }

  if (cleanUrl === '/terms') {
    return {
      title: 'Terms and Conditions | Sheharyar Siraj',
      description: 'Terms covering fixed-price quotes, pay on approval, 10-day post-launch guarantee, and client code ownership.',
      canonical: 'https://sheharyarsiraj.com/terms/',
      schema,
    };
  }

  return {
    title: 'Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst',
    description: 'AI agent developer & data analyst: agentic workflows, voice AI agents, RAG chatbots, n8n, vibe coding, Power BI dashboards, SQL & Excel automation.',
    canonical: 'https://sheharyarsiraj.com/',
    schema,
  };
}

function routeClean(url: string) {
  return url.slice(0, -1);
}

export function render(url: string) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  );
  return { html };
}
