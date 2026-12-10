// ============================================================
//  EDIT THIS FILE to update your portfolio. Everything on the
//  page (text, links, projects, jobs, skills) comes from here.
// ============================================================

import ecommerceImg from './assets/ecommerce.jpg'
import healthcareImg from './assets/healthcare-ai.jpg'
import realEstateImg from './assets/real-estate.jpg'

// 'light' = pastel theme, 'dark' = red / black / grey / gold theme.
// Visitors can switch with the button in the top bar; this is the starting theme.
export const DEFAULT_THEME = 'light'

export const LINKS = {
  github: 'https://github.com/SaiJahnaviD',
  linkedin: 'https://www.linkedin.com/in/saijahnavidamacharla',
  email: 'damacharla.saijahnavi@gmail.com',
  // Put your resume PDF in the /public folder (e.g. public/resume.pdf) and set './resume.pdf'
  resume: '',
}

export const FACTS = [
  { value: '2M+', text: 'healthcare records processed in Python and SQL pipelines', cls: 'f1' },
  { value: '60%', text: 'less manual data-prep effort through automation', cls: 'f2' },
  { value: '1,440+', text: 'daily patient readings in a real-time cloud pipeline', cls: 'f3' },
  { value: '3', text: 'environments (Dev, UAT, Prod) shipped with CI/CD', cls: 'f4' },
]

export const SUMMARY = [
  {
    cls: 'a1',
    title: 'My key skills',
    text: "I'm a full-stack engineer with a data and machine learning foundation. I build React front ends and serverless Python back ends on AWS (API Gateway, Lambda and Aurora PostgreSQL) and deploy them across Dev, UAT and Prod with CDK and GitHub Actions. On the data side I build Python and SQL pipelines, from 2M+ healthcare records (60% less manual prep) to AWS Glue, Kinesis, Redshift and Athena workflows and a real-time GCP pipeline handling 1,440+ daily patient readings, and I've put XGBoost models into production. As a Product Owner I run requirements, 2-week sprints and UAT with the people who use the software. I hold an M.S. in Applied Data Science and the AWS Certified Machine Learning Engineer – Associate certification.",
  },
  {
    cls: 'a2',
    title: 'How I use my tools',
    text: 'I pick each tool for a specific job and check what it gives me. I plan features, write and review code with Claude; I use ChatGPT and Gemini for second opinions and quick drafts of documents; and I turn to Perplexity when I need researched answers with sources, such as comparing AWS services or reading up on a new library. Day to day I build in React with Cursor for in-editor help, keep everything in Git on GitHub, and let GitHub Actions and CDK handle deployments. I treat AI-generated code as a first draft: I read it, run it and test it before it ships.',
  },
  {
    cls: 'a3',
    title: 'How I add value to a team',
    text: "I turn fuzzy requests into small, shippable steps and keep business users close with short iterations and weekly status updates. I build for production from day one: infrastructure as code, separate environments, monitoring and alerts, rollback plans, and checks at every stage (integration testing, UAT on real workflows and smoke tests before cutover), with automating those checks as my next step. I move prototypes and notebooks into reliable, documented services, I use AI tools to move faster without lowering the bar, and I'm comfortable working independently on a remote team, picking up a new domain quickly and writing things down so others can build on my work.",
  },
]

// Leave a link empty ('') and its button is hidden.
export const PROJECTS = [
  {
    key: 'rkdp',
    panel: 'l',
    badge: 'pn1',
    number: '01 · E-COMMERCE + INTERNAL PORTAL',
    title: 'RK Digital Printing platform',
    image: ecommerceImg,
    imageAlt: 'UI/UX concept board for a custom print and packaging storefront: desktop configurator and three mobile screens',
    intro:
      "A customer website and a role-based internal operations portal for a new digital printing company. I'm the Product Owner and the front-end and cloud developer, taking it from requirements to a live production site.",
    bullets: [
      'React + Vite customer site, pre-rendered per page, deployed through CDK and GitHub Actions',
      'Serverless back end: API Gateway and Python Lambda over Aurora PostgreSQL, with Secrets Manager and role-based access',
      'Multi-account AWS Organizations setup with Dev, UAT and Prod, CloudFront, Route 53 and ACM',
    ],
    owned: [
      ['Product', 'backlog and priorities, roadmap and release plans, 2-week sprints, the roles and responsibilities document, weekly status reports with AWS cost by service'],
      ['Portal', 'role model, MVP-1 scoped to the Store Manager role, React screens adapted to the live APIs, responsive layout'],
      ['Delivery', 'UAT test stories for branch managers, production cutover with 301 redirects and rollback backups, branch-based deploy model, SEO and Search Console setup'],
    ],
    tags: ['React', 'Vite', 'AWS CDK', 'Lambda (Python)', 'Aurora PostgreSQL', 'CloudFront', 'GitHub Actions'],
    links: { live: 'https://dev.rkdprint.com', repo: '', case: '' },
    liveLabel: 'Live dev site',
  },
  {
    key: 'samniai',
    panel: 'm',
    badge: 'pn2',
    number: '02 · AI HEALTHCARE PRODUCT',
    title: 'SamniAI Health',
    image: healthcareImg,
    imageAlt: 'UI/UX concept board for an AI clinical assistant: desktop dashboard with triage queue and vitals, plus three mobile screens',
    intro:
      'An AI healthcare product demo packaged with a case study covering the problem, the product decisions and the build. It draws on my healthcare data and generative AI work.',
    bullets: [
      "Product-led case study: who it's for, what it does and why",
      'Built on the AWS AI stack I use professionally, including Bedrock and retrieval-based assistants',
    ],
    tags: ['Healthcare AI', 'Amazon Bedrock', 'RAG', 'Product design'],
    links: { live: '', repo: '', case: '' },
    liveLabel: 'Live demo',
  },
  {
    key: 'realestate',
    panel: 'p',
    badge: 'pn3',
    number: '03 · FULL-STACK MARKETPLACE',
    title: 'Real-estate listing platform',
    image: realEstateImg,
    imageAlt: 'UI/UX concept board for a real-estate platform: desktop home with map and listings, plus three mobile screens',
    intro:
      'A Next.js property marketplace where visitors search by address, filter listings and see results on an interactive map, and signed-in users publish and manage their own listings.',
    bullets: [
      'Address search with Google Places autocomplete, with listings shown as markers on a Google Map',
      'Filters for bedrooms, bathrooms, parking and home type, with separate For Sale and For Rent views',
      'Listing pages with an image carousel and agent details; add, edit and publish flows with image uploads',
      'Clerk for authentication and Supabase for the Postgres database and file storage',
    ],
    tags: ['Next.js 14', 'React', 'Supabase', 'Clerk', 'Google Maps API', 'Tailwind CSS', 'shadcn/ui'],
    links: { live: '', repo: '', case: '' },
    liveLabel: 'Live site',
  },
]

export const PRACTICE = [
  {
    cls: 'pc1',
    kicker: 'Integration testing',
    title: 'Front end, API and database agree',
    text: 'I adapted the React portal to the back-end APIs and checked the live connection end to end: front end, API Gateway, Lambda and database had to agree on data shapes. Screens whose APIs did not exist yet, such as Inventory and Account Settings, stayed hidden until they did.',
  },
  {
    cls: 'pc2',
    kicker: 'End-to-end and acceptance',
    title: 'UAT on real store workflows',
    text: "When the internal portal moved to UAT with the client's branch managers, I wrote the day-to-day use-case test stories they walked through, applying an end-to-end mindset to real store operations.",
  },
  {
    cls: 'pc3',
    kicker: 'Smoke and regression',
    title: 'Verified production cutover',
    text: 'For the dev-to-prod move I confirmed every page returned 200, the 404 page worked and the www to root 301 redirect behaved (checked with curl), and I kept backups of the old site and DNS for rollback.',
  },
]

export const PRACTICE_NOTES = [
  {
    cls: 'a',
    label: 'Safe release path',
    text: 'A develop / feature / main branch model gives a safe place to run those checks before customers see anything: develop deploys to dev automatically, feature branches deploy to dev on demand, and main reaches prod only when I run the deploy.',
  },
  {
    cls: 'b',
    label: 'Next step',
    text: 'Automate the smoke checks I run by hand today as a Playwright test that runs on every push to develop, and add unit tests around the front-end logic I wrote, such as store-hours display.',
  },
]

// dot = colour of the timeline dot (any CSS colour variable from styles.css)
export const JOBS = [
  {
    dot: 'var(--lav-d)',
    org: 'Samni Systems',
    place: 'Columbus, Indiana',
    dates: 'Mar 2026 to present',
    title: 'AWS AI Engineer · Full-Stack Developer · Product Owner',
    intro: 'Lead an e-commerce website and an internal operations portal for a digital printing company, from requirements through production.',
    groups: [
      {
        cls: 'g1',
        title: 'Full-stack engineering',
        items: [
          'Built the React (Vite) customer website with one pre-rendered page per route, a browse-only product catalog, a B2B enquiry form that submits through WhatsApp with an email fallback, and a responsive layout for phone and desktop',
          "Built the internal portal's React screens (orders, customers, dashboard and a role-based sidebar) and connected them to live Python Lambda APIs on API Gateway, backed by Aurora PostgreSQL, checking the connection end to end",
          'Set up CDK and GitHub Actions pipelines across Dev, UAT and Prod AWS accounts with a develop / feature / main branch deploy model',
          'Ran the dev-to-prod cutover on CloudFront, Route 53 and ACM with 301 redirects and rollback backups, and set up Google Search Console and SEO for the public site',
        ],
      },
      {
        cls: 'g2',
        title: 'Product ownership',
        items: [
          'Own and prioritize the backlog, roadmap and release plans for 2-week sprints; led MVP delivery and role-based access design, starting with the Store Manager role',
          'Wrote the roles and responsibilities document and UAT test stories for branch managers, and send weekly status reports that include AWS cost by service',
        ],
      },
      {
        cls: 'g3',
        title: 'Data and AI',
        items: [
          'Built data pipelines (Glue, Kinesis, Lambda, Redshift, Athena) and XGBoost models for order completion-time prediction and artwork print-readiness validation',
          'Delivered Bedrock-based RAG assistants, product Q&A chatbots and AI-powered dashboard insights',
        ],
      },
      {
        cls: 'g4',
        title: 'Security and operations',
        items: ['CloudWatch and SNS alerting, CloudTrail, least-privilege IAM, KMS and Secrets Manager across separate environments'],
      },
    ],
  },
  {
    dot: 'var(--mint-d)',
    org: 'Indiana University Indianapolis',
    dates: 'Aug 2024 to Dec 2025',
    title: 'AI Research Assistant',
    bullets: [
      'Built Python and SQL pipelines over 2M+ healthcare records and cut manual preparation effort by 60%',
      'Architected a serverless real-time diabetes risk monitoring pipeline on GCP (Pub/Sub, Cloud Functions, Cloud Scheduler, BigQuery) handling 1,440+ daily vital readings',
    ],
  },
  {
    dot: 'var(--peach-d)',
    org: 'Luddy School of Informatics, Computing, and Engineering',
    dates: 'Aug to Dec 2025',
    title: 'Responsible AI Teaching Assistant',
    text: 'Supported 36 undergraduate and graduate students and gave structured feedback on analysis, model evaluation and responsible AI practice.',
  },
  {
    dot: 'var(--sky-d)',
    org: 'Christopher B. Burke Engineering',
    dates: 'May to Aug 2025',
    title: 'GIS Analyst',
    text: 'Spatial analysis for floodplain and infrastructure projects using ArcGIS Pro, USGS data and GeoAI techniques.',
  },
  {
    dot: 'var(--pink-d)',
    org: 'Edunock',
    place: 'Hyderabad, India',
    dates: 'Apr 2022 to Aug 2024',
    title: 'Machine Learning Engineer',
    text: 'Analyzed behavior data from 1,000+ learners to drive a 45% engagement increase and shipped 10+ data-driven product features with product, engineering and UI/UX teams.',
  },
]

export const EDUCATION = [
  { degree: 'M.S., Applied Data Science', school: 'Indiana University Indianapolis · 2024 to 2025' },
  { degree: 'B.Tech, Computer Science and Engineering', school: 'Bapatla Engineering College' },
]

export const SKILLS = [
  { cls: 'k1', title: 'Languages and front end', items: ['Python', 'SQL', 'JavaScript', 'React', 'Next.js', 'Vite', 'HTML / CSS', 'Tailwind CSS'] },
  { cls: 'k2', title: 'Back end, cloud and delivery', items: ['AWS CDK', 'Lambda', 'API Gateway', 'Aurora PostgreSQL', 'DynamoDB', 'Supabase', 'CloudWatch', 'IAM / Secrets Manager', 'GitHub Actions'] },
  { cls: 'k3', title: 'Data, ML and AI', items: ['AWS Glue', 'Kinesis', 'Redshift / Athena', 'SageMaker', 'XGBoost', 'Amazon Bedrock', 'RAG', 'GCP BigQuery'] },
]

export const CERTS = [
  'AWS Certified Machine Learning Engineer – Associate',
  'Google Analytics 4 (GA4) Certification',
  'Google Associate Cloud Engineer (Google Cloud Skills Boost)',
  'AI Academy: GenAI 101 Certified',
  'Six Sigma',
  'Text-to-SQL: Amazon Redshift Serverless with Amazon Q',
  'Workato Foundations',
]
