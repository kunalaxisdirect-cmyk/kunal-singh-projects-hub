export type ProjectStatus = 'Active Development' | 'Operational' | 'Testing' | 'Planned';

export type ProjectCategory =
  | 'AI & Trading'
  | 'AI Assistant'
  | 'Business Automation'
  | 'Infrastructure';

export type ProjectLogoKey =
  | 'trading'
  | 'jarvis'
  | 'hr'
  | 'automation'
  | 'server'
  | 'biodata-studio'
  | 'biodata-collector'
  | 'team-tracker'
  | 'sheet-tracker'
  | 'n8n'
  | 'local-ai';

export interface ProjectItem {
  slug: string;
  route: string;
  logo: ProjectLogoKey;
  name: string;
  shortName: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusNote: string;
  shortDescription: string;
  technologies: string[];
  introduction: string;
  objective: string;
  features: string[];
  architectureOverview: string;
  architectureFlow: string[];
  futurePlans: string[];
  placeholdersNote: string;
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Trading',
  'AI Assistant',
  'Business Automation',
  'Infrastructure',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ai-trading',
    route: '/projects/ai-trading/',
    logo: 'trading',
    name: 'AI Trading Platform & NIFTY/BANKNIFTY Research Bot',
    shortName: 'AI Trading Platform',
    category: 'AI & Trading',
    status: 'Active Development',
    statusNote:
      'Status reflects reported private bot development; live trading telemetry and metrics are intentionally isolated from the public site.',
    shortDescription:
      'Automated market research and trading workflow system covering NIFTY 50 and BANK NIFTY analysis.',
    technologies: ['Python', 'Groq API', 'Google Sheets', 'REST APIs', 'Tailscale'],
    introduction:
      'The AI Trading Platform combines an AI Trading Automation System with a dedicated NIFTY 50 and BANK NIFTY Research Bot. It is designed to structure market research, automate data collection, and generate repeatable analysis workflows.',
    objective:
      'Reduce manual chart and data-review overhead by automating research pipelines while keeping execution logic and credentials strictly private.',
    features: [
      'Automated NIFTY 50 and BANK NIFTY research data workflows',
      'Structured signal and market-note logging into Google Sheets',
      'AI-assisted market summary generation via Groq API where configured',
      'Strict separation between public project documentation and private execution environment',
    ],
    architectureOverview:
      'Research scripts and trading automation run inside an isolated private environment on the Android phone server. No broker credentials, live order endpoints, or private hostnames are exposed to the public internet.',
    architectureFlow: [
      'Market Data & Research Inputs (Private)',
      'Python Analysis & AI Summary Engine (Groq API)',
      'Structured Logging (Google Sheets / Local Logs)',
      'Private Review & Alerts via Tailscale Mesh',
    ],
    futurePlans: [
      'Add sanitized, non-sensitive architecture diagrams and backtest methodology notes',
      'Introduce authenticated private status summaries if an API contract is enabled later',
      '[Placeholder: Add verified screenshots and non-sensitive workflow benchmarks when ready]',
    ],
    placeholdersNote:
      'Performance metrics, strategy parameters, and live trading logs are not published on this public portfolio.',
  },
  {
    slug: 'jarvis',
    route: '/projects/jarvis/',
    logo: 'jarvis',
    name: 'JARVIS Personal AI Assistant',
    shortName: 'JARVIS AI Assistant',
    category: 'AI Assistant',
    status: 'Operational',
    statusNote:
      'Reported operational in private environment; public web interface intentionally does not expose assistant command execution.',
    shortDescription:
      'Personal AI assistant integrating LLM reasoning with task orchestration and automation workflows.',
    technologies: ['Python', 'Node.js', 'Groq API', 'APIs', 'Tailscale'],
    introduction:
      'JARVIS is a custom personal AI assistant built to accelerate daily engineering, research, and automation tasks through fast LLM inference and scriptable tool integrations.',
    objective:
      'Provide a unified, low-latency personal assistant that connects natural-language prompts to local automation scripts without relying on expensive cloud subscriptions.',
    features: [
      'Fast LLM inference integration using Groq API where configured',
      'Modular Python and Node.js task handlers for personal productivity',
      'Integration hooks for Google Drive and Google Sheets workflows',
      'Private-only command execution protected behind Tailscale',
    ],
    architectureOverview:
      'JARVIS operates exclusively within the private network. Public visitors can read the system overview here, while actual assistant prompts and system actions remain inaccessible from the public web.',
    architectureFlow: [
      'Authorized Owner Request (Private Device)',
      'JARVIS Orchestrator (Python / Node.js)',
      'LLM Reasoning (Groq API) + Local Tooling',
      'Private Action Execution & Response',
    ],
    futurePlans: [
      'Expand modular plugin handlers for additional personal workflows',
      'Document safe, read-only public demo scenarios without exposing live backend',
      '[Placeholder: Add UI screenshots or interaction flow diagrams when available]',
    ],
    placeholdersNote:
      'Exact prompt templates, personal API keys, and private assistant endpoints are omitted for security.',
  },
  {
    slug: 'jsm-hr',
    route: '/projects/jsm-hr/',
    logo: 'hr',
    name: 'WhatsApp HR Recruitment Bot',
    shortName: 'WhatsApp HR Bot',
    category: 'Business Automation',
    status: 'Testing',
    statusNote:
      'Currently listed in Testing; live candidate data and WhatsApp session endpoints remain strictly private.',
    shortDescription:
      'Automated WhatsApp recruitment assistant for candidate intake, screening, and HR sheet tracking.',
    technologies: ['Node.js', 'JavaScript', 'Google Sheets', 'Google Drive', 'Tailscale'],
    introduction:
      'The WhatsApp HR Recruitment Bot automates repetitive recruitment communication, candidate detail collection, and structured HR record-keeping.',
    objective:
      'Streamline early-stage candidate screening and centralize applicant records in Google Sheets and Google Drive without manual copy-pasting.',
    features: [
      'Automated WhatsApp message handling for recruitment inquiries',
      'Structured candidate data capture into Google Sheets',
      'Document/resume organization support via Google Drive',
      'Private server execution with zero public database exposure',
    ],
    architectureOverview:
      'Built on Node.js and JavaScript, the bot processes incoming recruitment workflows in the private server environment and syncs structured records to Google Workspace.',
    architectureFlow: [
      'Candidate Inquiry (WhatsApp Channel)',
      'Node.js HR Workflow Engine (Private Server)',
      'Validation & Screening Prompts',
      'Google Sheets & Google Drive Sync',
    ],
    futurePlans: [
      'Add multi-stage screening templates and role-specific questionnaires',
      'Implement automated status notifications for HR reviewers',
      '[Placeholder: Add sanitized workflow screenshots and onboarding checklist]',
    ],
    placeholdersNote:
      'Candidate records, phone numbers, and WhatsApp integration tokens are never stored or exposed in this repository.',
  },
  {
    slug: 'automation',
    route: '/projects/automation/',
    logo: 'automation',
    name: 'Business Automation Systems',
    shortName: 'Business Automation',
    category: 'Business Automation',
    status: 'Operational',
    statusNote:
      'Core automation scripts are reported operational in private environments; specific client/business metrics are not claimed.',
    shortDescription:
      'Collection of Python and Node.js bots automating Google Drive, Google Sheets, and operational workflows.',
    technologies: ['Python', 'Node.js', 'JavaScript', 'Google Drive', 'Google Sheets'],
    introduction:
      'A modular suite of Python and Node.js automation scripts designed to eliminate repetitive data entry, file management, and reporting tasks.',
    objective:
      'Connect everyday business tools like Google Sheets and Google Drive with lightweight, reliable automation scripts at zero recurring SaaS cost.',
    features: [
      'Automated spreadsheet updates, formatting, and data synchronization',
      'Google Drive file routing and structured folder organization',
      'Scheduled Python and Node.js task runners',
      'Configurable API integrations without third-party automation fees',
    ],
    architectureOverview:
      'Each automation module runs as an independent script or lightweight service on the private server, authenticating securely via environment-managed credentials.',
    architectureFlow: [
      'Trigger / Schedule (Private Server)',
      'Python or Node.js Automation Script',
      'Google Workspace / External API Sync',
      'Audit Log & Error Notification',
    ],
    futurePlans: [
      'Standardize shared logging and retry utilities across all automation scripts',
      'Add a unified private health-check summary for scheduled jobs',
      '[Placeholder: Add individual automation module list as they are documented]',
    ],
    placeholdersNote:
      'Internal spreadsheet IDs, Drive folder links, and business-specific rules are kept private.',
  },
  {
    slug: 'multi-bot',
    route: '/projects/multi-bot/',
    logo: 'server',
    name: 'Multi-Bot Server Infrastructure',
    shortName: 'Multi-Bot Infrastructure',
    category: 'Infrastructure',
    status: 'Operational',
    statusNote:
      'Private Android + Tailscale infrastructure is reported operational; public portfolio operates independently on Cloudflare Pages.',
    shortDescription:
      'Android smartphone-hosted multi-bot runtime secured behind Tailscale private mesh networking.',
    technologies: ['Android Server', 'Tailscale', 'Python', 'Node.js', 'Cloudflare Pages'],
    introduction:
      'A zero-cloud-cost hosting architecture that runs multiple Python and Node.js automation bots on a dedicated Android smartphone while keeping the public portfolio decoupled on Cloudflare Pages.',
    objective:
      'Maximize hardware efficiency and maintain ₹0 hosting cost while ensuring public visitors can access the portfolio 24/7 without ever reaching the private phone server.',
    features: [
      'Decoupled public static/prerendered frontend on Cloudflare Pages',
      'Private bot execution isolated on Android phone server',
      'Encrypted peer-to-peer administrative access via Tailscale VPN',
      'Zero open inbound ports or public bot-control endpoints',
    ],
    architectureOverview:
      'Public users and search engines interact only with Cloudflare Pages. Administrative access to the Android server and bots occurs exclusively over Tailscale. Any future integration requires an explicit authenticated API contract with rate limiting and audit logs.',
    architectureFlow: [
      'Public Internet -> Cloudflare Pages (Static Portfolio & SEO)',
      'Tailscale Private Mesh (Encrypted Admin Only)',
      'Android Phone Server (Multi-Bot Runtime)',
      'Isolated Python & Node.js Bot Processes',
    ],
    futurePlans: [
      'Define a read-only, authenticated status contract if public uptime badges are desired later',
      'Add automated local log rotation and process supervision documentation',
      '[Placeholder: Add non-sensitive architecture benchmarks]',
    ],
    placeholdersNote:
      'Tailscale hostnames, internal IP addresses, and authentication keys are strictly excluded from all public code and docs.',
  },
  {
    slug: 'biodata-creation',
    route: '/projects/biodata-creation/',
    logo: 'biodata-studio',
    name: 'Smart Biodata Studio',
    shortName: 'Smart Biodata Studio',
    category: 'Business Automation',
    status: 'Active Development',
    statusNote:
      'Operates via private core server; public portfolio presents the system overview and architecture without exposing internal generator endpoints.',
    shortDescription:
      'Automated biodata generation, image enhancement, and template formatting studio powered by FastAPI and Python.',
    technologies: ['Python', 'Node.js', 'Google Drive', 'Google Sheets', 'Colab'],
    introduction:
      'Smart Biodata Studio automates generating clean, structured biodata documents from standardized inputs, reducing manual formatting time.',
    objective:
      'Produce consistent, ready-to-share biodata documents automatically from collected records while keeping personal data strictly private.',
    features: [
      'Structured template-driven biodata document generation',
      'Automated field mapping from validated intake data',
      'Optional heavy processing or batch generation via Google Colab / Core Server',
      'Private output storage in Google Drive without public exposure',
    ],
    architectureOverview:
      'Generation jobs run on the private core server (and can be offloaded to Google Colab for batch tasks). Output files are saved to private Google Drive folders and never exposed via public URLs.',
    architectureFlow: [
      'Validated Input Data (Private)',
      'Core Server / Colab Generation Engine',
      'Template & Document Formatting',
      'Private Google Drive Output',
    ],
    futurePlans: [
      'Add sanitized, sample-only template previews on the public page',
      'Standardize batch export pipelines between Core Server and Colab',
      '[Placeholder: Add anonymized UI screenshots when ready]',
    ],
    placeholdersNote:
      'Personal biodata records, private templates, and internal generator endpoints are never exposed on this public website.',
  },
  {
    slug: 'biodata-collector',
    route: '/projects/biodata-collector/',
    logo: 'biodata-collector',
    name: 'Smart Biodata Collector',
    shortName: 'Smart Biodata Collector',
    category: 'Business Automation',
    status: 'Active Development',
    statusNote:
      'Operates via private core server; private collector links and candidate submissions are strictly excluded from public pages.',
    shortDescription:
      'Automated intake, validation, and organization pipeline collecting biodata records into Google Sheets and Drive.',
    technologies: ['Node.js', 'Python', 'Google Sheets', 'Google Drive', 'Tailscale'],
    introduction:
      'Smart Biodata Collector centralizes incoming biodata submissions, validates required fields, and organizes records and attachments into structured storage.',
    objective:
      'Replace manual message/file sorting with an automated, structured intake pipeline connected to Google Sheets and Google Drive.',
    features: [
      'Automated intake parsing and field validation',
      'Structured record logging into Google Sheets',
      'Organized file routing into Google Drive folders',
      'Strict isolation of private collector links and core server endpoints',
    ],
    architectureOverview:
      'The collector service runs on the private core server behind Tailscale. Public visitors on Kunal Projects Hub cannot access private collector links, submission logs, or core server APIs.',
    architectureFlow: [
      'Private Intake Channel',
      'Core Server Collector Service',
      'Field Validation & Normalization',
      'Google Sheets & Google Drive Archive',
    ],
    futurePlans: [
      'Add automated duplicate-entry detection and status tagging',
      'Connect batch analytics summaries to Google Colab when needed',
      '[Placeholder: Add sanitized architecture diagram details when finalized]',
    ],
    placeholdersNote:
      'Private collector links, user submissions, and core server hostnames are intentionally omitted for privacy and security.',
  },
  {
    slug: 'matrimonial-team-tracker',
    route: '/projects/matrimonial-team-tracker/',
    logo: 'team-tracker',
    name: 'Matrimonial Service Team Tracker',
    shortName: 'Matrimonial Team Tracker',
    category: 'Business Automation',
    status: 'Operational',
    statusNote:
      'Operates on private internal workflow infrastructure; team member records and client details remain strictly confidential.',
    shortDescription:
      'Internal team coordination, task assignment, and follow-up tracking system for matrimonial service operations.',
    technologies: ['Google Sheets', 'Node.js', 'Python', 'Tailscale'],
    introduction:
      'The Matrimonial Service Team Tracker streamlines daily team coordination, client follow-ups, and service status tracking across matrimonial operations.',
    objective:
      'Give operations teams clear visibility into assigned tasks, follow-up timelines, and daily service progress without manual status chasing.',
    features: [
      'Structured task assignment and daily team status tracking',
      'Automated follow-up reminders and stage updates',
      'Real-time synchronization with Google Sheets',
      'Private access controls protecting client and team records',
    ],
    architectureOverview:
      'Runs within the private automation environment and syncs structured operational updates to internal Google Sheets without exposing team dashboards to the public web.',
    architectureFlow: [
      'Team Activity & Updates',
      'Tracker Automation Engine',
      'Status Validation & Assignment',
      'Google Sheets Operational Log',
    ],
    futurePlans: [
      'Add automated daily summary digests for team leads',
      'Integrate seamless status handoffs with JSM Biodata Collector',
      '[Placeholder: Add anonymized workflow screenshots when ready]',
    ],
    placeholdersNote:
      'Internal team member names, client lists, and sheet URLs are never exposed publicly.',
  },
  {
    slug: 'auto-sheet-tracker',
    route: '/projects/auto-sheet-tracker/',
    logo: 'sheet-tracker',
    name: 'Auto Google Sheet Tracker Bot',
    shortName: 'Auto Sheet Tracker Bot',
    category: 'Business Automation',
    status: 'Operational',
    statusNote:
      'Runs as an automated private background bot; target spreadsheet IDs and sync logs are kept private.',
    shortDescription:
      'Automated bot that monitors, formats, deduplicates, and updates Google Sheets records in real time.',
    technologies: ['Python', 'Node.js', 'Google Sheets API', 'Google Drive'],
    introduction:
      'The Auto Google Sheet Tracker Bot eliminates manual spreadsheet maintenance by automatically syncing, validating, and updating Google Sheets across workflows.',
    objective:
      'Ensure Google Sheets remain clean, structured, and up-to-date automatically whenever new records arrive from bots or team trackers.',
    features: [
      'Automated row insertion, status updates, and timestamping',
      'Duplicate detection and structured field formatting',
      'Cross-sheet synchronization for multi-bot pipelines',
      'Zero recurring SaaS cost using Google Sheets API',
    ],
    architectureOverview:
      'Operates as a scheduled and event-driven background service on the private server, authenticating via environment-managed Google service credentials.',
    architectureFlow: [
      'Incoming Bot / Form Event',
      'Auto Sheet Tracker Bot',
      'Validation & Deduplication',
      'Google Sheets Live Update',
    ],
    futurePlans: [
      'Add configurable rule templates for new tracker sheets',
      'Implement automated error alerts over private channels',
      '[Placeholder: Add non-sensitive sync architecture diagram]',
    ],
    placeholdersNote:
      'Google service account keys, spreadsheet IDs, and operational data are strictly excluded from public files.',
  },
  {
    slug: 'n8n-local',
    route: '/projects/n8n-local/',
    logo: 'n8n',
    name: 'n8n Local Workflow Automation',
    shortName: 'n8n Local Workflows',
    category: 'Business Automation',
    status: 'Operational',
    statusNote:
      'Runs locally on private infrastructure; internal webhook URLs and workflow credentials are kept strictly private.',
    shortDescription:
      'Self-hosted n8n workflow automation engine running locally for zero-cost API orchestration and triggers.',
    technologies: ['n8n', 'Node.js', 'Webhooks', 'Google Sheets', 'Tailscale'],
    introduction:
      'Self-hosted n8n workflow automation running locally to connect APIs, webhooks, Google Sheets, and AI bots without paying for cloud automation subscriptions.',
    objective:
      'Automate multi-step triggers, webhook routing, and scheduled data pipelines locally at ₹0 SaaS cost.',
    features: [
      'Self-hosted visual workflow orchestration with zero per-task cloud fees',
      'Local webhook triggers and scheduled cron automations',
      'Direct integration with Google Workspace, Python scripts, and AI endpoints',
      'Private-only admin UI protected behind local network / Tailscale',
    ],
    architectureOverview:
      'n8n runs locally on private hardware, orchestrating internal workflows and syncing outputs to Google Sheets or local bots without exposing the n8n editor publicly.',
    architectureFlow: [
      'Schedule / Internal Webhook',
      'Local n8n Workflow Engine',
      'API & Script Nodes',
      'Google Sheets / Bot Output',
    ],
    futurePlans: [
      'Add sanitized workflow architecture diagrams for key automations',
      'Document backup & export patterns for local n8n JSON workflows',
      '[Placeholder: Add non-sensitive workflow screenshots when ready]',
    ],
    placeholdersNote:
      'n8n webhook URLs, API credentials, and private workflow JSONs are omitted for security.',
  },
  {
    slug: 'local-ai-pc',
    route: '/projects/local-ai-pc/',
    logo: 'local-ai',
    name: 'Local AI Models on Low-End PC',
    shortName: 'Local AI (Low-End PC)',
    category: 'AI Assistant',
    status: 'Testing',
    statusNote:
      'Tested on low-resource consumer hardware; exact benchmark numbers are omitted until standardized.',
    shortDescription:
      'Running quantized local LLMs and offline AI inference efficiently on low-end PCs without expensive GPUs.',
    technologies: ['Quantized LLMs', 'GGUF / Ollama', 'Python', 'ONNX', 'CPU Inference'],
    introduction:
      'An engineering initiative focused on running lightweight, quantized local AI models smoothly on standard low-end PCs with limited RAM and no dedicated high-end GPU.',
    objective:
      'Enable private, offline AI experimentation and local assistant tasks without cloud API bills or expensive GPU hardware.',
    features: [
      'Quantized GGUF / ONNX model execution tuned for CPU and low-RAM systems',
      'Local API endpoint compatibility for private Python and Node.js tools',
      'Zero external data leakage — prompts stay 100% offline on local hardware',
      'Fallback hybrid routing with Groq API when cloud speed is needed',
    ],
    architectureOverview:
      'Lightweight quantized models run locally on the PC with memory-mapped weights and tuned thread counts, serving private local scripts over localhost.',
    architectureFlow: [
      'Local Prompt / Script Request',
      'Quantized Model Runtime (CPU / Low-RAM)',
      'Local Inference Engine',
      'Offline Response Output',
    ],
    futurePlans: [
      'Publish verified memory usage & token-speed notes once benchmarked',
      'Integrate optional local fallback for JARVIS offline mode',
      '[Placeholder: Add tested model compatibility table]',
    ],
    placeholdersNote:
      'Specific hardware benchmarks and token-per-second figures are left as placeholders until formally measured.',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
