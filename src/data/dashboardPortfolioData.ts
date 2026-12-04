export interface DashboardProject {
  id: string;
  title: string;
  client: string;
  category: 'Power BI' | 'Advanced Excel' | 'Data Analytics & SEO' | 'Python & Machine Learning';
  badge: string;
  tool: string;
  tools: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  shortDesc: string;
  fullDesc: string;
  metrics: {
    kpi: string;
    secondaryKpi: string;
    impact: string;
  };
  chartsIncluded: string[];
  deliverables: string[];
}

export const DASHBOARD_PROJECTS: DashboardProject[] = [
  {
    id: 'dash-internee-homepage-ab-testing',
    title: 'Homepage UX A/B/n Testing & GA4 Experimentation Readout',
    client: 'Internee.pk Virtual Internship (CRO & UX Analytics)',
    category: 'Data Analytics & SEO',
    badge: 'GA4 A/B TESTING & BAYESIAN CRO',
    tool: 'Python, SciPy, GA4 Telemetry & Seaborn',
    tools: ['Python', 'A/B Testing', 'Bayesian Stats', 'GA4', 'SciPy', 'CRO'],
    image: '/assets/images/dashboards/dashboard-internee-homepage-ab-testing.webp',
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-homepage-ab-testing',
    shortDesc: '28-day randomized homepage A/B/n experiment across 24,000 GA4 sessions using SRM checks, Bonferroni Z-tests, Bayesian posteriors, and mobile speed guardrails.',
    fullDesc: 'Designed and analyzed a 3-arm homepage UX experiment for Internee.pk comparing Classic Hero (Control A), Social Proof + Interactive Track Finder (Variant B), and Autoplay Video + Countdown (Variant C). Passed SRM randomization checks (p = 0.252) and power targets (7,112/arm), proved Variant B lifted conversion by +53.7% (6.71% -> 10.31%) while cutting bounce by 7.6 pts, and blocked Variant C after mobile latency exceeded the 2,400 ms guardrail.',
    metrics: {
      kpi: '+53.7% Conv. Lift',
      secondaryKpi: '24,000 GA4 Sessions',
      impact: '+1,621 Apps / Month'
    },
    chartsIncluded: [
      'Conversion Rate & Bounce Rate Comparison with 95% Wilson Confidence Intervals',
      'Full Homepage UX Funnel (Engaged -> CTA Click -> Application) & Scroll Depth',
      'Bayesian Beta-Binomial Posterior Density Distributions (40,000 Draws)',
      '28-Day Cumulative Convergence Curves (Week 1 No-Peeking Window)',
      'Device (Mobile/Desktop/Tablet) & 5-Channel Conversion Lift Segmentation',
      'Mobile Page Load Guardrail Check (2,400 ms Limit) & Monthly Rollout Impact'
    ],
    deliverables: [
      'Pre-Test Statistical Power & MDE Sample Size Calculator',
      'SRM Chi-Square Integrity Check & Bonferroni-Adjusted Hypothesis Tests',
      'Bayesian Posterior Simulation & Guardrail Telemetry Engine',
      'Executive Readout Report, 6 Charts, Pytest Suite & 9-Slide 4:5 Portrait Carousel PDF'
    ]
  },
  {
    id: 'dash-internee-competitor-pricing',
    title: 'Competitor Pricing, Offerings & Market Intelligence Pipeline',
    client: 'Internee.pk Virtual Internship (Scraping & BI)',
    category: 'Data Analytics & SEO',
    badge: 'BEAUTIFULSOUP4 & PRICING BI',
    tool: 'Python, BeautifulSoup4, Pandas & Seaborn',
    tools: ['Python', 'BeautifulSoup4', 'JSON-LD', 'Pandas', 'Pricing Strategy', 'Seaborn'],
    image: '/assets/images/dashboards/dashboard-internee-competitor-pricing.webp',
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-competitor-pricing',
    shortDesc: 'Ethical web scraping and competitive benchmarking pipeline analyzing pricing tiers, 10 service capabilities, and learner engagement across 8 EdTech and virtual internship platforms.',
    fullDesc: 'Architected a robots.txt-compliant BeautifulSoup4 and JSON-LD scraping pipeline comparing Internee.pk against 7 local Pakistani, South Asian, and global virtual internship platforms. Normalizes USD and PKR tiers, maps 10 core service capabilities, computes Value-for-Money scores and 4-quadrant market positioning, and models a 3-tier Good-Better-Best pricing ladder projecting +148.7% cohort ARPU lift.',
    metrics: {
      kpi: '+148.7% ARPU Lift',
      secondaryKpi: '8 Platforms Scraped',
      impact: '80% Feature Coverage'
    },
    chartsIncluded: [
      'Competitor Pricing Architecture — Standard vs. Pro Tier (PKR Normalized)',
      '10-Capability Service & Feature Coverage Heatmap Across 8 Platforms',
      'Competitive Positioning Map (Standard Price vs. Feature Completeness vs. Rating)',
      'Learner Satisfaction, Review Volume, Completion & Community Engagement Benchmark',
      'Normalized Value-for-Money Index Ranked Across Pakistan & Global Peers',
      'Recommended 3-Tier Good-Better-Best Pricing Ladder & Cohort Revenue Simulation'
    ],
    deliverables: [
      'robots.txt-Compliant BeautifulSoup4 + JSON-LD HTML Scraper',
      'Multi-Currency Normalization (USD/PKR) & Capability Gap Diagnostics',
      '3-Tier Cohort Revenue & ARPU Pricing Simulator',
      'Automated Strategy Report, 6 Charts, Pytest Suite & LinkedIn Carousel PDF'
    ]
  },
  {
    id: 'dash-internee-lms-churn',
    title: 'LMS Learner Churn Prediction & Personalized Retention Engine',
    client: 'Internee.pk Virtual Internship (Predictive ML)',
    category: 'Python & Machine Learning',
    badge: 'RANDOM FOREST & GRADIENT BOOSTING',
    tool: 'Python, Scikit-learn, Pandas & SciPy',
    tools: ['Python', 'Random Forest', 'Gradient Boosting', 'Scikit-learn', 'Pandas', 'Joblib'],
    image: '/assets/images/dashboards/dashboard-internee-lms-churn.webp',
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-lms-churn-prediction',
    shortDesc: 'End-to-end machine learning pipeline analyzing LMS login frequency, course progress, and missed assignments across 1,200 learners to predict churn and trigger personalized support.',
    fullDesc: 'Built a supervised churn prediction and personalized intervention system for Internee.pk LMS activity logs. Engineered behavioral indicators (composite engagement index, 14-day login momentum, assignment completion rate, support friction), benchmarked Random Forest (0.964 ROC-AUC, 90.4% recall), Gradient Boosting (0.963 ROC-AUC, 92.5% recall), and Logistic Regression via 5-fold CV, and built a severity-ranked support playbook projecting a 36.9% relative churn drop.',
    metrics: {
      kpi: '0.964 Test ROC-AUC',
      secondaryKpi: '1,200 LMS Learners',
      impact: '-36.9% Projected Churn'
    },
    chartsIncluded: [
      'Behavioral Density Profiles (Login Frequency, Inactivity Gap, Completion, Missed Tasks)',
      'Holdout ROC & Precision-Recall Curves (Random Forest vs. Gradient Boosting vs. Baseline)',
      'Tuned-Threshold Confusion Matrix & Multi-Metric Model Benchmark',
      'Top 12 Churn Predictors via Holdout Permutation Feature Importance',
      '4-Tier Learner Risk Stratification & Track x Cohort Churn Heatmap',
      'Personalized Support Trigger Queue & Projected Churn Rate Reduction (39.2% -> 24.7%)'
    ],
    deliverables: [
      'Behavioral Feature Engineering & Leak-Free ColumnTransformer Pipeline',
      'Serialized Random Forest / Gradient Boosting Production Artifact (.joblib)',
      'Individualized Churn Driver Diagnosis & Priority Intervention Queue CSV',
      'Automated Executive Report, 6 Charts, Pytest Suite & LinkedIn Carousel PDF'
    ]
  },
  {
    id: 'dash-internee-resume-screening',
    title: 'Automated Intern Resume Filtering & Job Matching Engine',
    client: 'Internee.pk Virtual Internship (NLP & ML)',
    category: 'Python & Machine Learning',
    badge: 'SPACY, NLTK & TF-IDF / BERT',
    tool: 'Python, spaCy, NLTK & Scikit-learn',
    tools: ['Python', 'spaCy', 'NLTK', 'TF-IDF', 'LSA / BERT', 'Scikit-learn'],
    image: '/assets/images/dashboards/dashboard-internee-resume-screening.webp',
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-resume-screening',
    shortDesc: 'End-to-end NLP resume screening pipeline extracting canonical skills and merged experience duration to rank intern applicants across 6 technical tracks.',
    fullDesc: 'Engineered an automated resume filtering and candidate-to-job matching pipeline for Internee.pk. Extracts normalized technical skills via spaCy PhraseMatcher and NLTK preprocessing, strips header URLs to prevent false positives, merges overlapping internship date ranges, and ranks 360 candidate-role pairs using weighted skill overlap (45%), hybrid TF-IDF and semantic similarity via LSA/BERT (35%), and experience/education fit (20%).',
    metrics: {
      kpi: '100% Precision@5',
      secondaryKpi: '360 Candidate-JD Pairs',
      impact: '95.7% Faster Screening'
    },
    chartsIncluded: [
      'Composite Match Score Distribution & Per-Role Filtering Funnel',
      'Top Shortlisted Candidates Score Decomposition (Skills + Similarity + Experience)',
      'TF-IDF vs. Semantic (LSA/BERT) vs. Hybrid Ranking Quality Benchmark (NDCG@5: 99.7%)',
      'Applicant Talent Pool Skill Supply vs. Job Demand Scarcity Chart',
      'Extracted Experience Duration vs. Final Match Decision Tier Scatter',
      'Recruiter Screening Time Reduction Impact (24.0 hrs -> 1.0 hr)'
    ],
    deliverables: [
      'Multi-Format Resume Loader (PDF, DOCX, TXT, JSON, CSV)',
      'spaCy PhraseMatcher + NLTK Skill Canonicalization & Experience Parser',
      'Explainable Hybrid TF-IDF & Semantic (LSA/BERT) Matching Engine',
      'Automated Evaluation Report, 6 Charts, Pytest Suite & LinkedIn Carousel PDF'
    ]
  },
  {
    id: 'dash-internee-social-analytics',
    title: 'Cross-Platform Social Media Engagement & Content Strategy Pipeline',
    client: 'Internee.pk Virtual Internship (API Analytics)',
    category: 'Data Analytics & SEO',
    badge: 'META & LINKEDIN API ANALYTICS',
    tool: 'Python, Meta API, LinkedIn API & SciPy',
    tools: ['Python', 'Meta Graph API', 'LinkedIn REST API', 'Pandas', 'SciPy', 'Seaborn'],
    image: '/assets/images/dashboards/dashboard-internee-social-analytics.webp',
    githubUrl: 'https://github.com/Sheharyar-ans/internee-pk-social-media-analytics',
    shortDesc: 'Automated Python API pipeline analyzing Instagram, LinkedIn, and Facebook engagement trends across 384 posts and 3.93M organic reach to optimize content strategy.',
    fullDesc: 'Built a modular Python social analytics pipeline integrating Meta Graph API v21.0 (Instagram Business and Facebook Pages) and LinkedIn REST API alongside a reproducible 12-month benchmark dataset. Normalizes Asia/Karachi (PKT) timestamps, validates format and topic lift with Kruskal-Wallis non-parametric tests (p < 0.0001), and generates an automated 90-day content strategy report.',
    metrics: {
      kpi: '3.93M Organic Reach',
      secondaryKpi: '9.87% Weighted ER',
      impact: '384 Posts Benchmarked'
    },
    chartsIncluded: [
      '12-Month Engagement Rate & Organic Reach Trends with Cohort Hiring Windows',
      'Cross-Platform Performance Benchmark (Reach, ER Spread, Likes/Comments/Shares)',
      'Content Format Effectiveness Heatmaps (Reels vs. Carousels vs. Images)',
      'Content Pillar 2x2 Strategic Quadrant Matrix (Reach vs. ER vs. Share Velocity)',
      'Optimal Publishing Windows Heatmap by Day of Week & PKT Time Block',
      'Audience Advocacy & Interaction Quality Mix (Share Rate vs. Comment Rate)'
    ],
    deliverables: [
      'Modular Meta Graph API v21.0 & LinkedIn REST API Extractors',
      'PKT-Normalized ETL, Weighted KPI Engine & IQR Viral Outlier Flagging',
      'Kruskal-Wallis Statistical Validation & Linear Growth Slope Modeling',
      'Executive Content Strategy Report, 6 Charts, Pytest Suite & Carousel PDF'
    ]
  },
  {
    id: 'dash-customer-churn-streamlit',
    title: 'Customer Churn Prediction & Retention Machine Learning App',
    client: 'Subscription & Telecom Analytics (Live Streamlit App)',
    category: 'Python & Machine Learning',
    badge: 'STREAMLIT & MACHINE LEARNING',
    tool: 'Python, Streamlit & Scikit-learn',
    tools: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'Predictive Modeling', 'Cloud Deployment'],
    image: '/assets/images/dashboards/dashboard-customer-churn-streamlit.webp',
    liveUrl: 'https://dsaprojectjp.streamlit.app/',
    shortDesc: 'Live cloud-deployed machine learning application that predicts customer churn probabilities using 15 demographic, contract, and usage parameters.',
    fullDesc: 'Engineered an interactive predictive data science application hosted live on Streamlit Cloud (dsaprojectjp.streamlit.app). Trained on multi-parametric customer telemetry including contract duration, monthly charges, tenure, support ticket frequency, and payment history to compute real-time churn risk classifications.',
    metrics: {
      kpi: '15-Feature ML Model',
      secondaryKpi: 'Sub-Second Inference',
      impact: 'Interactive Churn Scoring'
    },
    chartsIncluded: [
      'Multi-Factor Customer Telemetry Inputs (Tenure, Contract, Monthly Usage)',
      'Real-Time Binary Churn Classification & Risk Probability Meter',
      'Customer Support Call Frequency Hazard Scoring',
      'Contract Type & Payment Method Sensitivity Analysis',
      'Interactive Web-Based Prediction Workspace on Streamlit Cloud'
    ],
    deliverables: [
      'End-to-End Supervised ML Pipeline with Scikit-learn',
      'Live Cloud-Hosted Interactive Streamlit Deployment (dsaprojectjp.streamlit.app)',
      'Dynamic Form Ingestion & Multi-Parametric Normalization',
      'Real-Time Probability Estimation & Churn Retention Flags'
    ]
  },
  {
    id: 'dash-housing-data-report',
    title: 'Housing Market Valuation & Property Analytics Dashboard',
    client: 'Real Estate Investment Trust (USA & EU)',
    category: 'Power BI',
    badge: 'POWER BI REAL ESTATE BI',
    tool: 'Power BI & DAX',
    tools: ['Power BI', 'DAX Measures', 'Spatial Modeling', 'Statistical Valuation', 'Interactive Filters'],
    image: '/assets/images/dashboards/dashboard-real-estate-housing.webp',
    shortDesc: 'Comprehensive executive property market valuation dashboard analyzing 546 properties, pricing variance by furnishing, stories, and structural amenities.',
    fullDesc: 'Architected an end-to-end real estate market intelligence dashboard in Power BI. Analyzed $4.77M average property pricing across furnished ($5.61M), semi-furnished ($4.87M), and unfurnished tiers. Features parametric multi-story price per square meter analysis, basement/guestroom correlation models, and air conditioning premium valuations.',
    metrics: {
      kpi: '$4.77M Overall Avg Price',
      secondaryKpi: '546 Properties Evaluated',
      impact: '64% AC & 67% Basement Correlation'
    },
    chartsIncluded: [
      'Average Price by Furnishing Status ($5.61M vs $3.90M)',
      'Number of Stories per Square Metre (1 to 4 stories)',
      'Status of Basement and Guestroom Distribution',
      'Structural Story Ratio (42.9% semi-furnished, 33.6% unfurnished)',
      'AC Valuation Premium Ratio (59.8% with AC at $5.96M avg)'
    ],
    deliverables: [
      'ETL Data Cleansing & Normalization in Power Query',
      'Custom DAX Measures for Parametric Property Valuation',
      'Interactive Multi-Select Slicers & Dynamic Filtering',
      'Executive Summary Report Exportable to C-Suite'
    ]
  },
  {
    id: 'dash-sales-financial-excel',
    title: 'Executive Sales, Revenue & Financial KPI Model',
    client: 'Multinational Wholesale Distributor',
    category: 'Advanced Excel',
    badge: 'EXCEL FINANCIAL MODELING',
    tool: 'Advanced Excel & Power Query',
    tools: ['Advanced Excel', 'Power Query', 'Financial Modeling', 'Pivot Charts', 'YoY / MoM Variance'],
    image: '/assets/images/dashboards/dashboard-sales-financial-excel.webp',
    shortDesc: 'Executive financial model consolidating $127.93M in gross sales, $101.83M net revenue, and $16.89M net profit across 5 enterprise market tiers.',
    fullDesc: 'Engineered an advanced financial and commercial sales performance model in Microsoft Excel utilizing automated Power Query ETL. Consolidates 1.13M units sold and $127.93M gross sales across Government (470K units), Midmarket, Enterprise, Channel Partners, and Small Business tiers with dynamic YoY, MoM, and QoQ variance analysis.',
    metrics: {
      kpi: '$101.83M Net Revenue',
      secondaryKpi: '$16.89M Net Profit (16.6%)',
      impact: '1.13M Units Tracked Globally'
    },
    chartsIncluded: [
      'Product Discount Allocation Donut Breakdown',
      'Units Sold by Enterprise Market Segment',
      'Product Profit Contribution Matrix',
      'Monthly Revenue vs. Gross Sales Seasonal Bar Chart',
      'Regional Performance YoY, MoM, and QoQ Pivot Grid'
    ],
    deliverables: [
      'Automated Power Query Multi-Source Data Ingestion',
      'Dynamic YoY / MoM / QoQ Variance Slicers & Scenarios',
      'Multi-Product Discount Sensitivity Financial Tables',
      'C-Suite Executive Presentation Workbook'
    ]
  },
  {
    id: 'dash-seo-audit-traffic',
    title: 'Web Traffic, Security Audit & SEO Infrastructure Telemetry',
    client: 'Enterprise SaaS & Web Publishing Network',
    category: 'Data Analytics & SEO',
    badge: 'SEO & SECURITY TELEMETRY',
    tool: 'Data Studio / Power BI & GA4',
    tools: ['Google Analytics 4 API', 'Search Console', 'Security Audits', 'Backlink Velocity', 'Power BI'],
    image: '/assets/images/dashboards/dashboard-seo-audit-traffic.webp',
    shortDesc: 'Centralized web operations telemetry dashboard tracking 360,000 visitors, 73% website security score, global search rankings, and backlink velocity.',
    fullDesc: 'Designed an integrated web operations, security health, and SEO telemetry dashboard monitoring 360,000 total visitors and 60,000 monthly unique visitors. Simultaneously tracks cyber health metrics (resolving 42 loading errors, 15 malicious intrusions, 108 warning logs, and 26 attack vectors) alongside backlink acquisition velocity and search rankings.',
    metrics: {
      kpi: '360,000 Total Visitors',
      secondaryKpi: '73% Infrastructure Audit Score',
      impact: '40% Organic Traffic Dominance'
    },
    chartsIncluded: [
      'Global Alexa & Search Ranking Velocity (+23% YTD)',
      'Security Audit Health Matrix (Errors, Warnings, Intrusions)',
      'Backlink Distribution (Editorial, Guest, Citations, Text Links)',
      'Traffic Channel Acquisition (40% Organic, 20% Direct, 20% Email)',
      'Monthly New vs. Lost Link Differential Chart'
    ],
    deliverables: [
      'Multi-Source API Aggregation (GA4, Search Console, Security Logs)',
      'Real-Time Vulnerability Alert & Resolution Tracker',
      'Organic Acquisition Attribution & Conversion Models',
      'Automated Executive Performance Scorecards'
    ]
  },
  {
    id: 'dash-cloud-migration-powerbi',
    title: 'Enterprise Cloud Migration Portfolio & Workload Governance',
    client: 'Fortune 500 Enterprise IT Division',
    category: 'Power BI',
    badge: 'POWER BI CLOUD ANALYTICS',
    tool: 'Power BI Enterprise & DAX',
    tools: ['Power BI', 'DAX Measures', 'Cloud Telemetry', 'Cost Governance', 'Multi-Cloud / Hybrid'],
    image: '/assets/images/dashboards/dashboard-cloud-migration-powerbi.webp',
    shortDesc: 'Multi-cloud migration governance dashboard tracking 73,000 migrated workloads, $929.07M total program capital, and cross-platform downtime telemetry.',
    fullDesc: 'Architected a mission-critical Cloud Migration Governance Dashboard in Power BI for a global enterprise IT program. Visualizes 73,000 enterprise workloads across Hybrid Cloud ($0.22B), Google Cloud ($0.20B), and Multi-Cloud ($0.19B) environments with SLA downtime tracking (24.4 hrs avg) and team allocation across 13,000 engineers.',
    metrics: {
      kpi: '73K Workloads Migrated',
      secondaryKpi: '$929.07M Capital Managed',
      impact: '24.4h Avg Migration SLA'
    },
    chartsIncluded: [
      'Migration Status Breakdown (33.4% Completed, 29.2% In-Progress)',
      'Actual Cost by Target Cloud Architecture (Hybrid, GCP, Multi-Cloud)',
      'Engineering Team Size Distribution by Priority',
      'Sub-System Platform Analysis & Industry Review Drill-Downs',
      'Migration Strategy Timelines & Monthly Budget Trends'
    ],
    deliverables: [
      'Enterprise Multi-Cloud Telemetry Data Warehouse Integration',
      'Executive Portfolio Governance & Risk Metrics',
      'Real-Time Project Milestone Tracking Gauges',
      'Cross-Industry Cost Benchmark & Budget Variance Visuals'
    ]
  },
  {
    id: 'dash-marketing-growth-bi',
    title: 'Omni-Channel Marketing, Social Audience & Traffic BI',
    client: 'Digital Agency & Performance Marketing Network',
    category: 'Power BI',
    badge: 'MARKETING & AUDIENCE BI',
    tool: 'Power BI & Social Analytics',
    tools: ['Power BI', 'Meta API', 'Google Search Console', 'Multi-Channel Attribution', 'DAX'],
    image: '/assets/images/dashboards/dashboard-marketing-growth-bi.webp',
    shortDesc: 'Omni-channel marketing analytics dashboard uniting 200,000 web visitors, 32,000 social followers across 4 platforms, and search ranking trajectories.',
    fullDesc: 'Built an omni-channel marketing and audience growth intelligence dashboard. Consolidates Facebook, Twitter, LinkedIn, and YouTube follower expansion (8,000 followers each with up to 23% YTD growth) alongside 200,000 site visitors, 82% technical audit rating, and 30-day search volume patterns.',
    metrics: {
      kpi: '200,000 Visitors Tracked',
      secondaryKpi: '32,000 Social Audience',
      impact: '+23% Ranking Velocity'
    },
    chartsIncluded: [
      'Cross-Platform Social Follower Growth (Facebook, X, LinkedIn, YouTube)',
      'Daily Traffic Patterns Over Rolling 7 Days',
      'Site Technical Audit Score & Issue Log (82% / 20 Resolved)',
      'Monthly Estimated vs. Actual Visitor Volume Area Chart',
      '30-Day Search Query Volume Velocity Graph'
    ],
    deliverables: [
      'Social Media & Web Analytics API Automated Ingestion',
      'Unified Omni-Channel Attribution Data Model',
      'Automated Weekly Executive Performance Reporting',
      'SEO Search Intent & Technical Issue Resolution Log'
    ]
  }
];
