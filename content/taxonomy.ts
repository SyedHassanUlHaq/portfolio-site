/**
 * Single source of truth for filters, labels and search synonyms.
 * To add a category/industry/technology: add one line here, then use its id in project files.
 * A typo in a project file fails the build with a clear message.
 */

export type Term = {
  label: string;
  /** Extra words that should find this term in search ("postgres" → PostgreSQL). */
  aliases?: string[];
  /** Short client-facing line, used on the Capabilities section (types only). */
  blurb?: string;
};


export type Faq = { q: string; a: string };

export type Tone = "peach" | "butter" | "sky" | "sage" | "lilac" | "rose" | "mint" | "sand" | "periwinkle" | "clay";

/**
 * What a client is trying to get done, in their words. This is the main way visitors browse the work.
 * `phrase` completes the sentence "I want AI to ..." in the homepage picker.
 */
export const NEEDS: Record<string, Term & { phrase: string; tone: Tone; seoTitle: string; seoDescription: string; h1: string; intro: string; answer: string; faq: Faq[] }> = {
  calls: {
    answer: "An AI voice agent is software that answers or places phone calls in a natural human voice, works out what the caller wants and takes action, such as qualifying a lead, booking an appointment or updating your CRM. I build them with ElevenLabs, Twilio and your existing tools.",
    faq: [
      {
            "q": "What can an AI voice agent do on a business phone line?",
            "a": "It can answer inbound calls like a receptionist, tell new leads from existing clients, collect project and contact details, and hand over to a person when needed. It can also place outbound follow-up calls that work out whether a lead wants to book, call back later or isn't interested."
      },
      {
            "q": "Which tools do you build voice agents with?",
            "a": "ElevenLabs for the voice and conversation, Twilio for telephony, OpenAI for the language model, and n8n or GoHighLevel to connect the agent to your CRM and workflows."
      },
      {
            "q": "Can the voice agent update my CRM?",
            "a": "Yes. In my projects the agent submits structured details through webhook tools and writes the outcome of each call back to the CRM, so statuses update without manual entry."
      }
],
    seoTitle: "AI Voice Agent for Small Business Calls",
    seoDescription: "Hire an AI voice agent developer: inbound AI receptionists and outbound follow-up callers built with ElevenLabs, Twilio and CRM integration. See real projects.",
    h1: "AI voice agents that answer and make your calls",
    intro: "I build AI phone agents that answer inbound calls like a real receptionist, follow up with leads by phone, qualify callers and write the outcome straight into your CRM. They run on ElevenLabs, Twilio and your existing tools, and I handle the whole build myself.",
    label: "Answer & make calls",
    phrase: "answer and make my phone calls",
    tone: "peach",
    blurb: "AI receptionists and callers that sound human, book appointments and never miss a call.",
    aliases: ["phone", "voice", "receptionist", "call", "calls", "caller", "voice agent"],
  },
  leads: {
    answer: "AI lead generation and cold email automation finds prospects, researches each company, writes personalised emails with AI, enrols leads in sending campaigns and follows up based on how each lead behaves. I build these in n8n with tools such as Apollo and Instantly.",
    faq: [
      {
            "q": "How does your cold email automation work?",
            "a": "It finds and enriches leads through Apollo.io, researches each company from its website, has Claude write a personalised email, and enrols the lead in an Instantly campaign. Leads are then sorted by what they did (opened, clicked or ignored) so follow-ups match, and a report is produced for each campaign."
      },
      {
            "q": "Which tools does it use?",
            "a": "n8n for the workflows, Apollo.io for leads, Claude for writing, Google Sheets for data, WordPress for site integration and Instantly for sending."
      },
      {
            "q": "Do the emails sound generic?",
            "a": "Each email is written for the individual lead from real research on their company, rather than from one shared template."
      }
],
    seoTitle: "AI Lead Generation for Small Business",
    seoDescription: "Automated lead discovery, company research, personalised AI emails and smart follow-ups using n8n, Apollo and Instantly. See how I built it.",
    h1: "Lead generation and cold email that runs itself",
    intro: "I build systems that find prospects, research each company, write personalised emails with AI, enrol leads in email campaigns and follow up based on how each lead behaves. Below are the outbound and lead-generation systems I've built.",
    label: "Get more leads",
    phrase: "find and email new leads for me",
    tone: "butter",
    blurb: "Find the right prospects, research them and send personal outreach on autopilot.",
    aliases: ["lead generation", "cold email", "outreach", "prospecting", "sales"],
  },
  crm: {
    answer: "CRM automation moves information into your CRM and between your tools without manual entry, so every call, form and deal lands at the right pipeline stage. My work spans GoHighLevel, Monday.com, Zapier and n8n.",
    faq: [
      {
            "q": "Which CRMs and tools do you work with?",
            "a": "GoHighLevel, Monday.com and HubSpot, connected through Zapier, n8n and Google Apps Script, with Fathom for call recordings and Microsoft Teams and Google Sheets alongside. I've also fixed broken HubSpot workflow automations for clients."
      },
      {
            "q": "How do sales calls get into the CRM?",
            "a": "In one system I built, finishing a call in Fathom triggers a Zapier automation that updates the contact in GoHighLevel. That creates or updates the opportunity, and an n8n workflow classifies the call and records the outcome."
      },
      {
            "q": "Can you keep two tools in sync in both directions?",
            "a": "Yes. I built a two-way sync between Google Sheets and Monday.com using Apps Script and the Monday.com GraphQL API, with batch processing and retries."
      }
],
    seoTitle: "CRM Automation for Small Business",
    seoDescription: "CRM and sales automation with GoHighLevel, Monday.com, Zapier and n8n: calls, forms and deals synced to the right pipeline stage automatically.",
    h1: "CRM and sales automation that keeps your pipeline current",
    intro: "I connect calls, forms, call recordings and deals to your CRM so every lead lands at the right stage without manual data entry. My work spans GoHighLevel, Monday.com, Zapier and n8n.",
    label: "Keep my CRM updated",
    phrase: "keep my CRM and sales pipeline up to date",
    tone: "sky",
    blurb: "Calls, forms and deals land in your CRM with the right stage, every time.",
    aliases: ["crm", "pipeline", "gohighlevel", "follow up", "follow-up", "sales"],
  },
  reports: {
    answer: "Automated reporting pulls numbers from your marketing, sales and project tools into one dashboard or a scheduled report, so nobody copies figures by hand. Some of my reports also include AI-written summaries and recommendations.",
    faq: [
      {
            "q": "Which sources can reports pull from?",
            "a": "In my projects: WebinarJam, GoHighLevel, Facebook, LinkedIn, Asana and Fathom, stored in Supabase and shown in a React dashboard."
      },
      {
            "q": "Can AI write the report summary?",
            "a": "Yes. For Asana I built weekly and quarterly reports where an OpenAI model writes the analysis and recommendations and the report is emailed to stakeholders."
      },
      {
            "q": "Are the numbers updated automatically?",
            "a": "Yes. Scheduled n8n workflows sync the data, for example weekly, so the dashboard stays current without anyone touching it."
      }
],
    seoTitle: "Automated Reporting for Small Business",
    seoDescription: "Automated reporting and analytics dashboards that pull data from your marketing, sales and project tools, with AI-written summaries. See real projects.",
    h1: "Reports and dashboards that fill themselves",
    intro: "I build dashboards and scheduled reports that pull numbers from your marketing, sales and project tools, so nobody copies figures by hand. Some include AI-written summaries and recommendations.",
    label: "Stop manual reporting",
    phrase: "build my reports for me",
    tone: "sage",
    blurb: "Dashboards and weekly reports that fill themselves, so nobody copies numbers by hand.",
    aliases: ["report", "reporting", "dashboard", "analytics", "kpi", "metrics"],
  },
  knowledge: {
    answer: "An AI knowledge assistant answers questions from your own documents, such as SOPs and policies, instead of from the open internet. The technique is called retrieval-augmented generation, or RAG. I build them as chatbots and as voice assistants.",
    faq: [
      {
            "q": "What is RAG in plain English?",
            "a": "The assistant first looks up the relevant passages in your documents, then writes its answer from them. That keeps answers tied to your material instead of the AI's guesses."
      },
      {
            "q": "How does the knowledge stay up to date?",
            "a": "A scheduled workflow re-fetches your documents, rebuilds the knowledge base and replaces the old one. In my document editor, search embeddings are refreshed automatically whenever a file changes."
      },
      {
            "q": "Can it work by voice as well as chat?",
            "a": "Yes. I've built both: an ElevenLabs voice assistant for SOP questions, and a chatbot that can also send emails on request."
      }
],
    seoTitle: "AI Knowledge Base & Document Chatbot (RAG)",
    seoDescription: "Build an AI knowledge base or document chatbot (RAG) that answers from your SOPs and files, by chat or voice. See real projects and how they work.",
    h1: "AI assistants that answer from your own documents",
    intro: "I build chatbots and voice assistants that answer questions from a company's SOPs and documents, with knowledge that updates itself when the source changes. This is retrieval-augmented generation (RAG), explained in plain English in each project.",
    label: "Search company knowledge",
    phrase: "answer questions from my documents",
    tone: "lilac",
    blurb: "Ask in plain English, get answers from your own SOPs and documents, with the latest version.",
    aliases: ["knowledge base", "sop", "documents", "chatbot", "search", "rag", "assistant"],
  },
  social: {
    answer: "Social media reply automation uses AI to answer customer comments and messages, filter spam and abuse, and escalate to a person when needed, using your real business data so replies stay accurate.",
    faq: [
      {
            "q": "Can AI reply to Instagram comments safely?",
            "a": "In my Instagram system every comment is checked for spam and aggression, support requests are escalated, and a reply is written only after matching the comment to real event data."
      },
      {
            "q": "Where does the AI get its answers?",
            "a": "From your own data. Event information is stored in a vector database and retrieved by meaning for each comment, so replies are grounded rather than invented."
      },
      {
            "q": "Can I moderate it myself?",
            "a": "Yes. I built an operations dashboard to switch workflows on and off, watch executions, and review or delete comments."
      }
],
    seoTitle: "AI Chatbots & Social Media Reply Automation",
    seoDescription: "AI chatbots and social media reply automation with spam filtering and escalation, grounded in your own data. See Instagram and chat bot projects.",
    h1: "AI that replies to your customers and comments",
    intro: "I build AI that answers customer questions on social media and chat, filters spam and abuse, escalates when a human is needed, and uses your real business data to reply accurately.",
    label: "Handle customer replies",
    phrase: "reply to my customers and comments",
    tone: "rose",
    blurb: "Chatbots and moderation that answer questions on social media and chat, politely and accurately.",
    aliases: ["instagram", "social media", "comments", "chatbot", "support", "customer service", "moderation"],
  },
  connect: {
    answer: "Integration automation connects the apps your team already uses so information moves between them automatically. I do this with n8n, Zapier and direct API work.",
    faq: [
      {
            "q": "Which tools can you connect?",
            "a": "Slack, Asana, Microsoft Teams, Google Sheets, Monday.com, GoHighLevel, Gmail, Google Drive, Fathom, WebinarJam and more, using n8n, Zapier or the tools' own APIs."
      },
      {
            "q": "Do you use n8n or Zapier?",
            "a": "Both. I've built production workflows in each, and I write direct API code when neither fits."
      },
      {
            "q": "Can an automation start from a chat message?",
            "a": "Yes. In one project, a request posted in Slack creates a complete Asana campaign with deadlines, email drafts and documents."
      }
],
    seoTitle: "n8n, Zapier & API Integration Developer",
    seoDescription: "n8n, Zapier and API integration work that connects Slack, Asana, Teams, Google Sheets, Monday.com and more. See real automation projects.",
    h1: "Connect your tools so nobody copy-pastes",
    intro: "I connect the apps your team already uses (Slack, Asana, Teams, Sheets, Monday and more) so information moves between them automatically, using n8n, Zapier and direct API work.",
    label: "Connect my tools",
    phrase: "connect my tools so I stop copy-pasting",
    tone: "mint",
    blurb: "Slack, Asana, Teams, Sheets, Monday and more, talking to each other automatically.",
    aliases: ["integration", "integrations", "sync", "zapier", "automation", "workflow", "api"],
  },
  data: {
    answer: "Web scraping and data extraction automation collects information from websites and forms automatically, then cleans and structures it so it's ready to use. I build it with Playwright, Apify and n8n.",
    faq: [
      {
            "q": "Can you scrape sites that need a login?",
            "a": "Yes. My financial-data pipeline keeps user sessions and works with Cloudflare-protected pages using open-source tools. Scraping should only be done where you have the right to the data."
      },
      {
            "q": "What happens to the data afterwards?",
            "a": "It's cleaned and parsed, optionally classified by an LLM, and stored where you need it, for example in MongoDB or Google Sheets."
      },
      {
            "q": "Can you fill in web forms automatically?",
            "a": "Yes. I've built automations that read each form's fields, map your data onto them with AI, and submit them with a headless browser."
      }
],
    seoTitle: "Web Scraping & Data Extraction Automation",
    seoDescription: "Web scraping and data extraction automation with Playwright, Apify and LLM classification, including login and Cloudflare-protected sites.",
    h1: "Reliable data collection from the web",
    intro: "I build scraping, form-filling and data-extraction pipelines that handle logins, bot protection and messy pages, then clean and classify the results so they're ready to use.",
    label: "Collect data from the web",
    phrase: "collect data from websites",
    tone: "sand",
    blurb: "Reliable scraping, form filling and data extraction, cleaned and ready to use.",
    aliases: ["scraping", "scraper", "extraction", "forms", "web", "monitoring"],
  },
  app: {
    answer: "A custom AI app wraps an automation in a proper product: login, database, dashboard and an interface your team or customers use. I build web apps and dashboards, and iOS and Android apps with React Native and Expo.",
    faq: [
      {
            "q": "Do you build mobile apps?",
            "a": "Yes. I built the 5dot app for iOS and Android with React Native and Expo, including sign-in with Apple and Google, push notifications, and the build and release pipeline for both app stores."
      },
      {
            "q": "Do you build web dashboards and admin panels?",
            "a": "Yes, with React and Vite on Supabase for login and data. Examples include a marketing and sales analytics dashboard and an operations dashboard for AI workflows."
      },
      {
            "q": "Can you add AI search to an app?",
            "a": "Yes. In my knowledge-base editor, embeddings are created automatically whenever a document is saved, so everything is searchable by meaning."
      }
],
    seoTitle: "Custom AI App & Dashboard Development",
    seoDescription: "Custom AI app development: React and Supabase web apps and dashboards, plus React Native and Expo mobile apps released to the App Store and Google Play.",
    h1: "A real product around the AI",
    intro: "When an automation needs a proper interface, I build it: web apps and dashboards with login and a database, and mobile apps for iOS and Android with React Native and Expo, all the way through to the app stores.",
    label: "Build a custom app",
    phrase: "run inside a custom app or dashboard",
    tone: "periwinkle",
    blurb: "A real product around the AI: login, database, dashboard and a clean interface.",
    aliases: ["web app", "dashboard", "saas", "full stack", "frontend", "backend", "software"],
  },
  models: {
    answer: "Custom AI model work is for problems that off-the-shelf AI doesn't solve well. I've built a deep-learning pipeline that classifies audio as real or synthetic, using Python, TensorFlow and Librosa.",
    faq: [
      {
            "q": "What kind of models have you built?",
            "a": "A pipeline that detects synthetic, AI-generated audio, written in Python with TensorFlow and Librosa."
      },
      {
            "q": "Have you worked on audio and video deepfake detection?",
            "a": "Yes, on both sides. I built the audio-detection pipeline, and I built the 5dot mobile app that presents audio, video and lip-sync detection results. The detection API behind 5dot was built by a separate backend developer."
      }
],
    seoTitle: "Custom AI Model Development",
    seoDescription: "Custom machine-learning pipelines for problems off-the-shelf AI can't solve, such as detecting AI-generated or synthetic audio.",
    h1: "Custom models when off-the-shelf AI isn't enough",
    intro: "I build models and pipelines for problems standard AI APIs don't handle well, such as detecting AI-generated audio.",
    label: "Custom AI models",
    phrase: "recognise things in audio, video or images",
    tone: "clay",
    blurb: "When off-the-shelf AI isn't accurate enough, a model trained for your problem.",
    aliases: ["machine learning", "deep learning", "classifier", "detection", "computer vision", "deepfake"],
  },
};

export const PROJECT_TYPES: Record<string, Term> = {
  "ai-agents": {
    label: "AI Agents",
    aliases: ["agent", "agentic", "autonomous", "llm", "multi-agent"],
    blurb: "Agents that reason, use your tools and finish real tasks — not chatbots that just answer.",
  },
  "ai-automation": {
    label: "AI Automation",
    aliases: ["automation", "workflow", "workflows", "automate", "ai workflow"],
    blurb: "Repetitive, judgment-heavy processes turned into reliable automated workflows.",
  },
  "voice-ai": {
    label: "Voice AI",
    aliases: ["voice agent", "voice", "phone", "call", "caller", "receptionist", "speech", "ai caller"],
    blurb: "Inbound and outbound AI phone agents that book, qualify and follow up.",
  },
  rag: {
    label: "RAG & Knowledge",
    aliases: ["rag", "retrieval", "knowledge base", "chatbot", "vector", "embeddings", "semantic search"],
    blurb: "Assistants grounded in your own documents and data, with sources.",
  },
  integrations: {
    label: "Integrations & APIs",
    aliases: ["integration", "api", "apis", "webhook", "sync", "connect"],
    blurb: "Systems that talk to each other — CRMs, marketplaces, payments, internal tools.",
  },
  "data-pipelines": {
    label: "Scraping & Data",
    aliases: ["scraping", "scraper", "scrape", "crawler", "etl", "pipeline", "data extraction"],
    blurb: "Reliable data collection, extraction and structuring at scale.",
  },
  "crm-automation": {
    label: "CRM & Sales Automation",
    aliases: ["crm", "gohighlevel", "ghl", "lead generation", "cold email", "outreach", "pipeline", "follow up", "follow-up", "sales"],
    blurb: "Leads, calls and deals flowing through your CRM automatically, with nothing falling through the cracks.",
  },
  "mobile-apps": {
    label: "Mobile Apps",
    aliases: ["mobile", "ios", "android", "app store", "google play", "react native", "expo", "push notifications"],
    blurb: "iOS and Android apps built, signed and released through both app stores.",
  },
  "full-stack": {
    label: "Full-Stack Apps",
    aliases: ["full stack", "fullstack", "web app", "web application", "saas", "dashboard", "frontend", "backend"],
    blurb: "Complete web products: UI, API and database, built to be maintained.",
  },
  "machine-learning": {
    label: "Machine Learning",
    aliases: ["ml", "deep learning", "model", "classifier", "computer vision", "detection"],
    blurb: "Custom models where off-the-shelf APIs don't cut it.",
  },
};

export const INDUSTRIES: Record<string, Term> = {
  "real-estate": { label: "Real Estate", aliases: ["property", "realtor", "realty", "brokerage"] },
  healthcare: { label: "Healthcare", aliases: ["medical", "clinic", "health"] },
  ecommerce: { label: "E-commerce", aliases: ["shopify", "amazon", "ebay", "store", "retail", "marketplace"] },
  logistics: { label: "Logistics", aliases: ["warehouse", "shipping", "fulfillment", "supply chain"] },
  marketing: { label: "Marketing & Sales", aliases: ["leads", "lead generation", "outreach", "crm", "sales"] },
  finance: { label: "Finance", aliases: ["fintech", "equity", "investing", "banking"] },
  saas: { label: "SaaS", aliases: ["software", "b2b"] },
  restaurants: { label: "Restaurants", aliases: ["food", "hospitality"] },
  legal: { label: "Legal", aliases: ["law", "contracts", "contract review", "compliance"] },
  events: { label: "Events & Ticketing", aliases: ["event", "ticketing", "tickets", "instagram"] },
  construction: { label: "Construction & Design", aliases: ["design build", "contractor", "renovation", "home services"] },
  "professional-services": { label: "Professional Services", aliases: ["agency", "consulting", "legal"] },
  media: { label: "Media & Security", aliases: ["deepfake", "video", "audio", "trust and safety"] },
  other: { label: "Other" },
};

export type TechGroup = "AI & LLM" | "Automation" | "Backend" | "Frontend" | "Data" | "Apps & APIs" | "Cloud & Tools";

export const TECH: Record<string, Term & { group: TechGroup }> = {
  // AI & LLM
  openai: { label: "OpenAI", group: "AI & LLM", aliases: ["gpt", "chatgpt", "gpt-4"] },
  anthropic: { label: "Claude / Anthropic", group: "AI & LLM", aliases: ["claude"] },
  langchain: { label: "LangChain", group: "AI & LLM" },
  langgraph: { label: "LangGraph", group: "AI & LLM" },
  crewai: { label: "CrewAI", group: "AI & LLM" },
  vapi: { label: "Vapi", group: "AI & LLM", aliases: ["voice"] },
  retell: { label: "Retell AI", group: "AI & LLM", aliases: ["voice"] },
  elevenlabs: { label: "ElevenLabs", group: "AI & LLM", aliases: ["voice", "tts", "text to speech"] },
  twilio: { label: "Twilio", group: "AI & LLM", aliases: ["sms", "phone", "voice"] },
  tensorflow: { label: "TensorFlow", group: "AI & LLM", aliases: ["deep learning"] },
  pytorch: { label: "PyTorch", group: "AI & LLM", aliases: ["deep learning"] },
  // Automation
  n8n: { label: "n8n", group: "Automation" },
  make: { label: "Make", group: "Automation", aliases: ["integromat"] },
  zapier: { label: "Zapier", group: "Automation" },
  // Backend
  python: { label: "Python", group: "Backend" },
  fastapi: { label: "FastAPI", group: "Backend", aliases: ["fast api"] },
  django: { label: "Django REST", group: "Backend", aliases: ["drf", "django rest framework"] },
  nodejs: { label: "Node.js", group: "Backend", aliases: ["node", "express"] },
  go: { label: "Go", group: "Backend", aliases: ["golang"] },
  // Frontend
  react: { label: "React", group: "Frontend" },
  nextjs: { label: "Next.js", group: "Frontend", aliases: ["next"] },
  typescript: { label: "TypeScript", group: "Frontend", aliases: ["ts"] },
  expo: { label: "Expo", group: "Frontend", aliases: ["react native", "eas", "ios", "android", "mobile"] },
  "react-native": { label: "React Native", group: "Frontend", aliases: ["mobile", "ios", "android"] },
  // Data
  postgresql: { label: "PostgreSQL", group: "Data", aliases: ["postgres", "sql"] },
  supabase: { label: "Supabase", group: "Data" },
  mongodb: { label: "MongoDB", group: "Data", aliases: ["mongo", "nosql"] },
  redis: { label: "Redis", group: "Data" },
  playwright: { label: "Playwright", group: "Data", aliases: ["scraping", "browser automation", "puppeteer"] },
  librosa: { label: "Librosa", group: "Data", aliases: ["audio"] },
  // Cloud & tools
  docker: { label: "Docker", group: "Cloud & Tools" },
  aws: { label: "AWS", group: "Cloud & Tools" },
  cloudflare: { label: "Cloudflare", group: "Cloud & Tools" },
  shopify: { label: "Shopify API", group: "Apps & APIs", aliases: ["ecommerce"] },
  "amazon-sp-api": { label: "Amazon API", group: "Apps & APIs", aliases: ["amazon", "fba", "fbm"] },
  "ebay-api": { label: "eBay API", group: "Apps & APIs", aliases: ["ebay"] },
  apollo: { label: "Apollo.io", group: "Apps & APIs", aliases: ["lead enrichment", "prospecting"] },
  instantly: { label: "Instantly", group: "Apps & APIs", aliases: ["cold email", "outreach"] },
  "google-sheets": { label: "Google Sheets", group: "Apps & APIs", aliases: ["sheets", "spreadsheet", "gsheets"] },
  "google-apps-script": { label: "Apps Script", group: "Apps & APIs", aliases: ["google apps script", "gas"] },
  "google-drive": { label: "Google Drive", group: "Apps & APIs" },
  gmail: { label: "Gmail", group: "Apps & APIs", aliases: ["email"] },
  outlook: { label: "Outlook", group: "Apps & APIs", aliases: ["microsoft", "email"] },
  "microsoft-teams": { label: "Microsoft Teams", group: "Apps & APIs", aliases: ["teams", "microsoft"] },
  slack: { label: "Slack", group: "Apps & APIs" },
  asana: { label: "Asana", group: "Apps & APIs" },
  monday: { label: "Monday.com", group: "Apps & APIs", aliases: ["monday crm"] },
  smartsuite: { label: "SmartSuite", group: "Apps & APIs" },
  wordpress: { label: "WordPress", group: "Apps & APIs", aliases: ["wp"] },
  "instagram-api": { label: "Instagram API", group: "Apps & APIs", aliases: ["instagram", "meta", "graph api"] },
  "facebook-api": { label: "Facebook API", group: "Apps & APIs", aliases: ["facebook", "meta", "graph api"] },
  "linkedin-api": { label: "LinkedIn API", group: "Apps & APIs", aliases: ["linkedin"] },
  webinarjam: { label: "WebinarJam", group: "Apps & APIs", aliases: ["webinar"] },
  fathom: { label: "Fathom", group: "Apps & APIs", aliases: ["call recording", "transcripts"] },
  apify: { label: "Apify", group: "Data", aliases: ["scraping", "actors", "web scraping"] },
  browserless: { label: "Browserless", group: "Data", aliases: ["headless browser", "scraping", "browser automation"] },
  beautifulsoup: { label: "BeautifulSoup", group: "Data", aliases: ["scraping", "bs4"] },
  spacy: { label: "spaCy", group: "AI & LLM", aliases: ["nlp"] },
  mistral: { label: "Mistral", group: "AI & LLM", aliases: ["llm"] },
  lakera: { label: "Lakera Guard", group: "AI & LLM", aliases: ["guardrails", "safety", "moderation"] },
  vite: { label: "Vite", group: "Frontend" },
  tailwind: { label: "Tailwind CSS", group: "Frontend", aliases: ["tailwindcss"] },
  tiptap: { label: "TipTap", group: "Frontend", aliases: ["rich text editor", "editor"] },
  firebase: { label: "Firebase", group: "Cloud & Tools", aliases: ["analytics", "remote config", "push notifications", "crashlytics"] },
  vercel: { label: "Vercel", group: "Cloud & Tools" },
  hubspot: { label: "HubSpot", group: "Apps & APIs", aliases: ["crm"] },
  gohighlevel: { label: "GoHighLevel", group: "Apps & APIs", aliases: ["ghl", "highlevel", "crm"] },
};

/**
 * Words that should behave the same in a search box. Each row is one group.
 * "real estate voice agent" → still finds a project tagged "Voice AI" + "Real Estate".
 */
export const SYNONYMS: string[][] = [
  ["agent", "agents", "agentic"],
  ["voice", "phone", "call", "calls", "caller", "receptionist"],
  ["rag", "retrieval", "knowledge"],
  ["scraper", "scraping", "scrape", "crawler"],
  ["crm", "hubspot", "gohighlevel", "ghl"],
  ["automation", "automate", "automations", "workflow", "workflows"],
  ["ecommerce", "e-commerce", "shopify", "store"],
  ["postgres", "postgresql"],
];

/** Landing pages for the tools clients search for by name. `{count}` becomes the number of projects using the tool. Every claim comes from a portfolio project or an Upwork review. */
export type ToolPage = { seoTitle: string; seoDescription: string; h1: string; answer: string; intro: string; faq: Faq[] };
export const TOOL_PAGES: Record<string, ToolPage> = {
  "n8n": {
    "seoTitle": "n8n Developer for AI Agents & Automation",
    "seoDescription": "Hire an n8n developer: AI agents, voice agent backends, lead generation, CRM syncs and reporting workflows. See {count} real n8n projects.",
    "h1": "n8n workflows that run your business processes",
    "answer": "n8n is a workflow automation platform that connects apps and AI models into automated processes. I build production n8n workflows for AI agents, voice agents, lead generation, CRM syncs and reporting, and I also debug and fix existing ones.",
    "intro": "{count} of the projects in my portfolio run on n8n, from AI chatbots that search company documents to voice agents that update a CRM. Here they are.",
    "faq": [
        {
            "q": "What have you built with n8n?",
            "a": "AI chatbots and knowledge assistants, voice-agent backends for ElevenLabs and Twilio, cold-email and lead-generation systems, Instagram reply automation, CRM and sales-call syncs, Asana and Slack automations, and scheduled marketing reports."
        },
        {
            "q": "Can you fix or debug an existing n8n workflow?",
            "a": "Yes. A client hired me to debug a voice assistant built with ElevenLabs, n8n and Twilio, and rated the work five stars. Send me the workflow and what's going wrong."
        },
        {
            "q": "Can n8n run AI agents?",
            "a": "Yes. In my projects n8n workflows call OpenAI and Claude, search company documents by meaning, keep conversation context, and trigger actions such as sending emails or updating a CRM."
        }
    ]
},
  "elevenlabs": {
    "seoTitle": "ElevenLabs Voice Agent Developer",
    "seoDescription": "Hire an ElevenLabs voice agent developer: AI receptionists, outbound follow-up callers and voice knowledge assistants connected to your CRM. See real projects.",
    "h1": "ElevenLabs voice agents that sound human and do real work",
    "answer": "ElevenLabs Agents lets you build conversational AI that talks by phone or in an app. I build and tune ElevenLabs voice agents with prompts, guardrails, knowledge bases and CRM integrations, and I debug existing ones.",
    "intro": "{count} of my projects are ElevenLabs voice agents: an inbound receptionist, an outbound follow-up caller, and a voice assistant that answers staff questions from company SOPs.",
    "faq": [
        {
            "q": "What kinds of ElevenLabs agents have you built?",
            "a": "An inbound AI receptionist that qualifies callers and writes to the CRM, an outbound agent that follows up with leads and updates their status, and a voice assistant that answers questions from a knowledge base kept in sync with company documents."
        },
        {
            "q": "Can you connect an ElevenLabs agent to my CRM and phone system?",
            "a": "Yes. I've connected agents to GoHighLevel through webhook tools, to n8n for workflows, and to Twilio for phone calls."
        },
        {
            "q": "Can you fix an ElevenLabs agent that isn't working?",
            "a": "Yes. I've debugged live voice assistants built on ElevenLabs, n8n and Twilio for clients, and that work was rated five stars."
        }
    ]
},
  "gohighlevel": {
    "seoTitle": "GoHighLevel Automation Developer",
    "seoDescription": "Hire a GoHighLevel developer: CRM automations, an AI voice receptionist, webhooks, and Zapier and n8n integrations. See real GoHighLevel projects.",
    "h1": "GoHighLevel automations that keep your pipeline moving",
    "answer": "GoHighLevel is an all-in-one CRM and marketing platform. I build automations on top of it: AI voice agents that write into it, workflows that move deals between stages, and integrations with Zapier, n8n, Fathom and Microsoft Teams.",
    "intro": "{count} projects in my portfolio run on or connect to GoHighLevel.",
    "faq": [
        {
            "q": "What have you built on GoHighLevel?",
            "a": "An AI voice receptionist that creates and updates contacts and opportunities, a sales-call pipeline where call summaries become opportunities, a client-onboarding flow that creates a Microsoft Teams channel when a form is submitted, and a marketing dashboard that pulls email results from it."
        },
        {
            "q": "Can you connect GoHighLevel to other tools?",
            "a": "Yes, with webhooks, Zapier and n8n. I've connected it to Fathom, Microsoft Teams, Google Sheets, Supabase and ElevenLabs."
        }
    ]
},
  "zapier": {
    "seoTitle": "Zapier Automation Expert",
    "seoDescription": "Hire a Zapier expert: multi-step Zaps with paths and code steps, CRM and call-recording syncs, Microsoft Teams provisioning. See real projects.",
    "h1": "Zapier automations that connect your apps without manual work",
    "answer": "Zapier connects apps so that an event in one triggers actions in others. I build multi-step Zaps with paths, filters, formatters and code steps, and combine them with n8n when a workflow needs more power.",
    "intro": "{count} of my projects use Zapier.",
    "faq": [
        {
            "q": "What have you built with Zapier?",
            "a": "A Fathom-to-GoHighLevel pipeline that turns call summaries into CRM opportunities, and a client-onboarding automation that creates a Microsoft Teams channel and posts a message whenever a deal moves stage."
        },
        {
            "q": "Should I use Zapier or n8n?",
            "a": "I use both. Zapier is quick for straightforward app-to-app triggers, while n8n suits branching, AI-heavy and data-heavy workflows. I'll tell you which fits your case."
        }
    ]
},
  "supabase": {
    "seoTitle": "Supabase Developer for AI Apps",
    "seoDescription": "Hire a Supabase developer: auth, Postgres, row-level security and AI vector search for dashboards, knowledge bases and chatbots. See {count} real projects.",
    "h1": "Supabase backends for AI apps, dashboards and search",
    "answer": "Supabase is an open-source backend with Postgres, authentication, storage and vector search. I use it as the database and login layer for dashboards, knowledge bases and AI chatbots, including search by meaning using embeddings.",
    "intro": "{count} of my projects are built on Supabase.",
    "faq": [
        {
            "q": "What have you built with Supabase?",
            "a": "An SOP knowledge base with roles, version history and automatic embeddings, an internal chatbot that searches documents by meaning, marketing and sales dashboards, an operations dashboard for AI workflows, and the data layer behind Instagram-reply and event-search systems."
        },
        {
            "q": "Can you add AI search to my data with Supabase?",
            "a": "Yes. I store embeddings in Supabase's vector store (pgvector), retrieve by meaning, and keep them in sync when your documents change."
        },
        {
            "q": "Do you handle login and permissions?",
            "a": "Yes. I use Supabase Auth with role-based access and row-level security policies."
        }
    ]
},
  "openai": {
    "seoTitle": "OpenAI API Developer & AI Agent Builder",
    "seoDescription": "Hire an OpenAI developer: chatbots, RAG over your documents, AI agents with tools, AI-written reports and data extraction. See {count} real projects.",
    "h1": "OpenAI-powered chatbots, agents and automations",
    "answer": "I use the OpenAI API for language models and embeddings inside real systems: chatbots that answer from your documents, agents that use tools, AI-written reports, and data extraction, usually orchestrated in n8n or Python.",
    "intro": "{count} of my projects use OpenAI. I also use Claude and other models where they're a better fit.",
    "faq": [
        {
            "q": "What have you built with OpenAI?",
            "a": "A knowledge chatbot with vector search, Instagram comment replies grounded in real data, weekly productivity reports with AI-written analysis, campaign scheduling from a Slack request, web-form filling, and LLM data extraction from varied datasets."
        },
        {
            "q": "Do you only use OpenAI?",
            "a": "No. I also use Claude, Mistral and ElevenLabs depending on the job, and I'll recommend what suits yours."
        }
    ]
},
  "twilio": {
    "seoTitle": "Twilio Voice Developer for AI Agents",
    "seoDescription": "Hire a Twilio developer for AI voice agents: outbound follow-up calls, voicemail handling and call workflows with ElevenLabs and n8n.",
    "h1": "Twilio phone calls, powered by AI voice agents",
    "answer": "Twilio provides the phone lines and call infrastructure, and an AI voice agent provides the conversation. I connect them, typically with ElevenLabs and n8n, so calls can be placed, answered and logged automatically.",
    "intro": "My outbound follow-up caller places its calls through Twilio, and I've also debugged other clients' Twilio-based voice assistants.",
    "faq": [
        {
            "q": "What have you built with Twilio?",
            "a": "An outbound follow-up system that fetches leads, places AI-driven calls, handles voicemail and updates the CRM with the outcome of each call."
        },
        {
            "q": "Can you debug a voice assistant that uses Twilio?",
            "a": "Yes. A client hired me to debug a voice assistant built with ElevenLabs, n8n and Twilio, and rated the work five stars."
        }
    ]
},
  "expo": {
    "seoTitle": "React Native & Expo Mobile App Developer",
    "seoDescription": "Hire a React Native and Expo developer: iOS and Android apps, App Store and Google Play releases, push notifications, Apple and Google sign-in.",
    "h1": "React Native apps, from first screen to app-store release",
    "answer": "React Native with Expo builds iOS and Android apps from one codebase. I build the app, set up sign-in and push notifications, and handle the build and release pipeline for both app stores.",
    "intro": "My 5dot project is a cross-platform app I built end to end on Expo.",
    "faq": [
        {
            "q": "Can you release an app to the App Store and Google Play?",
            "a": "Yes. I own the native build and release pipeline for both stores, including the Apple developer setup, signing, store submission and privacy declarations."
        },
        {
            "q": "Can you fix app-store build and upgrade problems?",
            "a": "Yes. On 5dot I fixed a Google Play rejection caused by the new 16 KB memory-page requirement by upgrading Expo SDK 52 to 54, then resolved the iOS and Android build errors that followed, working from the raw build logs."
        },
        {
            "q": "Which integrations have you built into mobile apps?",
            "a": "Sign in with Apple and Google, email sign-in with one-time codes, push notifications on iOS and Android, Firebase analytics and remote config, and secure token storage."
        }
    ]
},
};

/** Pages written for a type of client rather than a service. `starts` maps everyday problems to the service that solves them. */
export type AudiencePage = { label: string; seoTitle: string; seoDescription: string; h1: string; answer: string; intro: string; starts: [string, string][]; faq: Faq[] };
export const AUDIENCES: Record<string, AudiencePage> = {
  "small-business": {
    "label": "Small businesses",
    "seoTitle": "AI Automation for Small Business Owners",
    "seoDescription": "AI automation for small businesses in the USA, Europe and the UAE: voice receptionists, lead follow-up, CRM, reporting and integrations. See real projects.",
    "h1": "AI that handles the repetitive work, so your small business can grow",
    "answer": "AI automation for a small business means software that does repetitive work for you, such as answering calls, following up with leads, updating your CRM and building reports, so you and your team can spend your time on customers and growth. I design and build these systems end to end for small businesses in the USA, Europe and the UAE.",
    "intro": "You don't need a technical team to start. Tell me which part of your week eats the most time and I'll tell you honestly whether AI can take it on, how I'd build it, and which of my projects is closest.",
    "starts": [
        [
            "Missed calls and slow follow-up",
            "calls"
        ],
        [
            "Not enough leads, or no time to chase them",
            "leads"
        ],
        [
            "Admin and CRM eating your week",
            "crm"
        ],
        [
            "Reports built by hand in spreadsheets",
            "reports"
        ],
        [
            "Staff asking the same questions again and again",
            "knowledge"
        ],
        [
            "Customer messages piling up",
            "social"
        ],
        [
            "Copy-pasting between your tools",
            "connect"
        ]
    ],
    "faq": [
        {
            "q": "What can AI automation do for a small business?",
            "a": "It can answer and make phone calls, follow up with new leads, keep your CRM updated, produce weekly reports, answer customer questions on social media and in chat, and move information between the tools you already use. Each of those is a project in my portfolio."
        },
        {
            "q": "Do I need a technical team?",
            "a": "No. I build the system end to end and connect it to the tools you already use. What I need from you is a clear description of the process you want off your plate."
        },
        {
            "q": "How much does it cost?",
            "a": "It depends on the scope: what the system needs to do, which tools it connects and how much custom work is involved, so I don't list fixed prices. Describe what you need and I'll tell you honestly how I'd approach it and what's involved."
        },
        {
      "q": "I'm in the USA, Europe or the UAE. How do we work together?",
      "a": "Remotely, in English, and around your hours: I'm flexible with time zones. Book a call and the times show in your own timezone, or message me on WhatsApp, on Upwork or by email."
},
      {
      "q": "Will you sign an NDA, and how do you handle my data?",
      "a": "I'm happy to sign an NDA and to follow your requirements for how your data and tools are handled. Tell me what you need before we start and I'll tell you what's possible."
},
      {
      "q": "How do payments work?",
      "a": "Either through Upwork or by direct invoice, whichever you prefer."
},
      {
      "q": "What happens after the project is delivered?",
      "a": "I include two months of support after delivery."
},
        {
            "q": "Where should I start?",
            "a": "With one process: the one that costs you the most time each week. A small automation that works is a good first step, and we can build from it."
        }
    ]
},
};
