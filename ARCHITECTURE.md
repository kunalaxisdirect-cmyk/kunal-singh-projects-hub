# Architecture — Kunal Projects Hub

## Overview
Kunal Projects Hub uses a **2-Zone Hybrid Architecture** to guarantee 24/7 public availability and Google Search indexing at ₹0 cost while keeping private automation servers completely isolated.

```
[ Public Internet / Googlebot ]
              │ HTTPS
              ▼
[ Cloudflare Pages (*.pages.dev) ]  <── Static/Prerendered React + Vite Build
              │
              ╳  (No public bridge or proxy to private server)
              │
[ Tailscale Private Mesh (Admin Only) ]
              │ Encrypted Peer-to-Peer
              ▼
[ Android Phone Server ]
  ├── AI Trading & NIFTY/BANKNIFTY Research Bot
  ├── JARVIS Personal AI Assistant
  ├── JSM WhatsApp HR Recruitment Bot
  └── Business Automation Scripts (Python / Node.js)
```

## Why This Separation Matters
1. **Uptime & SEO**: Search engines can crawl and index Cloudflare Pages 24/7 even if the Android phone restarts or loses connectivity.
2. **Security**: Public visitors can never reach private bot APIs, internal hostnames, or local databases.
3. **Future Integration Contract**: If a future read-only status endpoint is ever connected, it must use an explicit API contract with authentication, authorization, rate limiting, input validation, audit logging, HTTPS, and environment-managed secrets.
