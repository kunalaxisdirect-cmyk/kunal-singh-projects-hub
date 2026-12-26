# Projects Registry Guide

All projects displayed on **Kunal Projects Hub** are driven by a single configuration file: `src/data/projects.ts`.

## Current Projects
1. **AI Trading Platform & NIFTY/BANKNIFTY Research Bot** (`/projects/ai-trading/`) — *Active Development*
2. **JARVIS Personal AI Assistant** (`/projects/jarvis/`) — *Operational*
3. **JSM WhatsApp HR Recruitment Bot** (`/projects/jsm-hr/`) — *Testing*
4. **Business Automation Systems** (`/projects/automation/`) — *Operational*
5. **Multi-Bot Server Infrastructure** (`/projects/multi-bot/`) — *Operational*
6. **JSM Biodata Studio** (`/projects/biodata-creation/`) — *Active Development*
7. **JSM Biodata Collector** (`/projects/biodata-collector/`) — *Active Development*
8. **Matrimonial Service Team Tracker** (`/projects/matrimonial-team-tracker/`) — *Operational*
9. **Auto Google Sheet Tracker Bot** (`/projects/auto-sheet-tracker/`) — *Operational*
10. **n8n Local Workflow Automation** (`/projects/n8n-local/`) — *Operational*
11. **Local AI Models on Low-End PC** (`/projects/local-ai-pc/`) — *Testing*

## How to Add a New Project
1. Add a new `ProjectItem` object to the `PROJECTS` array in `src/data/projects.ts`.
2. Add the matching route entry to `ROUTES` in `scripts/prerender.mjs` so it is prerendered and included in `sitemap.xml`.
3. Run `npm run build && npm test` to verify.
