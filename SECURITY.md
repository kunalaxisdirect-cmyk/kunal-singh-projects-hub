# Security Policy & Architecture

## Core Security Principles
1. **Zero Secrets in Source Control**: No API keys, passwords, Tailscale auth keys, or database credentials are stored in this repository.
2. **Private Infrastructure Isolation**:
   - Private Android phone server hostnames, internal IPs, and Tailscale endpoints are never included in frontend bundles or public documentation.
   - Public visitors cannot execute commands or access bot controls.
3. **HTTP Security Headers (`public/_headers`)**:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   - `Content-Security-Policy` restricting script, frame, and base-uri origins.
4. **Contact Form Protection**:
   - Client-side validation for Name, Email, Subject, and Message.
   - Honeypot anti-spam field to filter automated bots.
   - Safe `mailto:` fallback when no external endpoint is configured.

## Pre-Release Verification
Run `npm test` to verify that no private hostnames or secrets appear in `src/`, `public/`, or `dist/`.
