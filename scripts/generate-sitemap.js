import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');

// Only indexable, canonical URLs. Deleted/redirected/noindex URLs are excluded.
const SITEMAP_CONFIG = [
  { url: '/', priority: '1.0', changefreq: 'weekly' },

  // Lead & Conversion Pages
  { url: '/free-demo/', priority: '0.95', changefreq: 'weekly' },
  { url: '/pricing/', priority: '0.9', changefreq: 'weekly' },

  // Hubs
  { url: '/services/', priority: '0.9', changefreq: 'weekly' },
  { url: '/locations/', priority: '0.8', changefreq: 'weekly' },

  // Core Services (15)
  { url: '/services/ai-product-engineering/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/mcp-server-development/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/whatsapp-automation/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/excel-automation-data-cleaning/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/data-analytics-power-bi/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/data-science/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/workflow-automation-n8n/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/ai-voice-agents/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/ai-chatbots-rag/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/agentic-ai-applications/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/ai-engineering/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/vibe-coding-engineering/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/custom-wordpress-development/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/woocommerce-systems-architecture/', priority: '0.9', changefreq: 'weekly' },
  { url: '/services/white-label-agency-automation/', priority: '0.9', changefreq: 'weekly' },

  // White-Label Agency Portals
  { url: '/white-label/marketing-agencies/', priority: '0.85', changefreq: 'weekly' },
  { url: '/white-label/seo-agencies/', priority: '0.85', changefreq: 'weekly' },

  // Active Locations (5)
  { url: '/locations/dubai/', priority: '0.9', changefreq: 'weekly' },
  { url: '/locations/usa/', priority: '0.8', changefreq: 'weekly' },
  { url: '/locations/uk/', priority: '0.8', changefreq: 'weekly' },
  { url: '/locations/canada/', priority: '0.8', changefreq: 'weekly' },
  { url: '/locations/australia/', priority: '0.8', changefreq: 'weekly' },

  // Work Portfolio Hub, 6 Categories & Flagship Project Pages
  { url: '/work/', priority: '0.9', changefreq: 'weekly' },
  { url: '/work/saas-products/', priority: '0.85', changefreq: 'weekly' },
  { url: '/work/ai-websites/', priority: '0.9', changefreq: 'weekly' },
  { url: '/work/ai-automation/', priority: '0.9', changefreq: 'weekly' },
  { url: '/work/dashboards/', priority: '0.85', changefreq: 'weekly' },
  { url: '/work/data-science/', priority: '0.85', changefreq: 'weekly' },
  { url: '/work/websites/', priority: '0.85', changefreq: 'weekly' },
  { url: '/work/saas-products/bookledger-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/clientpulse-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/cleanflow-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/salonpulse-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/paygrid-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/flipledger-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/buildcost-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/stayhost-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/rentroll-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/stockbar-2027-pro/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/saas-products/local-service-saas-boilerplate/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/ai-websites/sheharyarsiraj-portfolio/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-websites/gulfcalc-gcc-calculators/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-websites/tenantnotice-legal-engines/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-websites/aio-calculator-suite/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-websites/strata-build-3d-showcase/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/ai-websites/lumiere-dental-studio-demo/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/ai-automation/ai-voice-receptionist-dental-clinics/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-automation/n8n-whatsapp-ai-support-router/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-automation/n8n-ai-lead-scoring-outreach/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-automation/n8n-autonomous-wp-blog-engine/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/ai-automation/n8n-rag-knowledge-pipeline/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/dashboards/executive-sales-financial-kpi-model/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/dashboards/omni-channel-marketing-power-bi-dashboard/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/data-science/lms-learner-churn-prediction-engine/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/data-science/homepage-ab-testing-ga4-experimentation/', priority: '0.8', changefreq: 'monthly' },
  { url: '/work/websites/woo-dubai-oud-house/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/websites/woo-uk-coffee-roasters/', priority: '0.85', changefreq: 'monthly' },
  { url: '/work/websites/woo-us-botanical-skincare/', priority: '0.85', changefreq: 'monthly' },

  // Supporting Pages
  { url: '/case-studies/', priority: '0.8', changefreq: 'weekly' },
  { url: '/freelancer-in-pakistan/', priority: '0.8', changefreq: 'monthly' },
  { url: '/certifications/', priority: '0.7', changefreq: 'monthly' },
  { url: '/about/', priority: '0.75', changefreq: 'monthly' },
  { url: '/contact/', priority: '0.8', changefreq: 'monthly' },

  // Active Tools (SEO tools removed/noindexed)
  { url: '/tools/', priority: '0.8', changefreq: 'weekly' },
  { url: '/tools/local-schema-generator/', priority: '0.75', changefreq: 'monthly' },
  { url: '/tools/wordpress-database-bloat-estimator/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/wordpress-cpt-code-exporter/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/wordpress-plugin-boilerplate-generator/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/voice-agent-roi-calculator/', priority: '0.85', changefreq: 'monthly' },
  { url: '/tools/ai-voice-prompt-designer/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/webhook-payload-tester/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/n8n-error-handler-generator/', priority: '0.8', changefreq: 'monthly' },
  { url: '/tools/rag-context-token-calculator/', priority: '0.8', changefreq: 'monthly' },

  // Blog Hub + Buyer-Intent Guides (Newest first)
  { url: '/blog/', priority: '0.85', changefreq: 'weekly' },
  { url: '/blog/hire-ai-agent-developer-for-small-business/', priority: '0.9', changefreq: 'monthly' },
  { url: '/blog/whatsapp-ai-chatbot-for-real-estate-leads/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/excel-to-power-bi-when-to-switch/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/how-much-does-a-wordpress-website-cost-in-2027/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/ai-receptionist-for-dental-clinics-cost-and-setup/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/n8n-vs-zapier-vs-make-for-lead-follow-up/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/power-bi-dashboard-examples-for-small-business/', priority: '0.85', changefreq: 'monthly' },
  { url: '/blog/sql-for-data-analysts-joins-window-functions-real-examples/', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/practical-power-bi-dashboard-design-guide-dax-data-modeling/', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/rag-architecture-for-voice-ordering-systems/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/mcp-enabled-voice-ai-telephony-agent-architecture/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/production-model-context-protocol-mcp-servers-agentic-ai-architecture/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/autonomous-ai-voice-telephony-sub-600ms-latency-enterprise/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/php2shell-core-vulnerability-wordpress-hardening-guide/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/decoupled-custom-wordpress-php-vip-architecture/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/building-sub-600ms-conversational-ai-voice-agents-vapi-twilio/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/scaling-woocommerce-hpos-10000-daily-orders-architecture/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/self-hosted-n8n-production-clusters-vs-zapier-enterprise-automation/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/production-rag-zero-hallucination-vector-architecture-hybrid-search/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/deterministic-agentic-ai-multi-agent-workflows-langgraph-python/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/the-invisible-technical-partner-how-digital-agencies-scale-development/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/eliminating-wordpress-database-bloat-autoload-optimization-security/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/automating-b2b-executive-intelligence-event-driven-etl-pipelines-bi/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/learn-sql-in-browser-interactive-sql-games-and-query-drills/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/learn-python-and-javascript-logic-browser-coding-challenges/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/best-browser-coding-games-learn-python-javascript-2d-arena/', priority: '0.7', changefreq: 'monthly' },
  { url: '/blog/ai-search-agentic-discovery-llms-txt-seo-aeo-geo-aio-wordpress-2026/', priority: '0.75', changefreq: 'monthly' },
  { url: '/blog/generative-engine-optimization-geo-schema-knowledge-graphs-ai-search/', priority: '0.75', changefreq: 'monthly' },

  // Architecture Guides (kept as credibility content)
  { url: '/architecture/sub-500ms-voice-ai-sip-telephony/', priority: '0.75', changefreq: 'monthly' },
  { url: '/architecture/deterministic-ai-agent-runtimes/', priority: '0.75', changefreq: 'monthly' },

  // Legal
  { url: '/privacy-policy/', priority: '0.5', changefreq: 'monthly' },
  { url: '/terms/', priority: '0.5', changefreq: 'monthly' },
];

export async function generateRssFeed() {
  const domain = 'https://sheharyarsiraj.com';
  let blogPosts = [];

  try {
    const { BLOG_POSTS } = await import('../src/data/blogData.ts');
    blogPosts = [...BLOG_POSTS].sort(
      (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
  } catch (err) {
    console.warn('Could not load BLOG_POSTS for RSS feed directly.', err);
  }

  const itemsXml = blogPosts
    .map((post) => {
      const pubDate = new Date(`${post.publishedDate}T09:00:00+05:00`).toUTCString();
      const cleanExcerpt = post.excerpt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const cleanTitle = post.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `    <item>
      <title>${cleanTitle}</title>
      <link>${domain}/blog/${post.slug}/</link>
      <guid isPermaLink="true">${domain}/blog/${post.slug}/</guid>
      <description>${cleanExcerpt}</description>
      <category>${post.category}</category>
      <pubDate>${pubDate}</pubDate>
      <author>sheharyar@sheharyarsiraj.com (${post.author.name})</author>
    </item>`;
    })
    .join('\n');

  const rssContent = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sheharyar Siraj | Power BI, n8n, AI and WordPress Guides</title>
    <link>${domain}/blog/</link>
    <description>Practical buyer guides on Power BI dashboards, n8n automation, AI receptionists, WhatsApp chatbots, and WordPress websites.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${domain}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  fs.writeFileSync(path.resolve(publicDir, 'rss.xml'), rssContent, 'utf-8');
  fs.writeFileSync(path.resolve(rootDir, 'rss.xml'), rssContent, 'utf-8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.resolve(distDir, 'rss.xml'), rssContent, 'utf-8');
  }
  console.log(`✓ Generated RSS Feed (${blogPosts.length} items)`);
}

export function generateSitemap() {
  const currentDate = '2026-12-31';
  const domain = 'https://sheharyarsiraj.com';

  const urlsXml = SITEMAP_CONFIG.map(
    (item) => `  <url>
    <loc>${domain}${item.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  ).join('\n');

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), xmlContent, 'utf-8');
  fs.writeFileSync(path.resolve(rootDir, 'sitemap.xml'), xmlContent, 'utf-8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), xmlContent, 'utf-8');
  }
  console.log(`✓ Generated XML Sitemap (${SITEMAP_CONFIG.length} indexable routes)`);
}

export async function generateFeeds() {
  generateSitemap();
  await generateRssFeed();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateFeeds();
}
