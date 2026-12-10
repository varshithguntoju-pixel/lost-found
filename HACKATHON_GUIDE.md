# The Lost & Found Detective — Hackathon Judge & Presenter Guide

## 1. Executive Summary
**The Lost & Found Detective** is an AI-powered campus Lost & Found investigation platform that coordinates four autonomous software agents to connect lost-item reports with found-item reports, verify private ownership without exposing sensitive details, and facilitate physical handover.

---

## 2. The 3-Minute Judge Presentation Script

### Minute 1: The Problem & Vision (0:00 - 1:00)
> *"Every semester across college campuses, thousands of water bottles, AirPods, chargers, and notebooks are lost. Traditional Lost & Found relies on paper binders or public social media posts where photos and exact details are publicly exposed — inviting fraudulent claims. We built **The Lost & Found Detective**, an autonomous 4-agent system that intelligently connects reports, verifies claims privately, and generates single-use pickup passcodes."*

### Minute 2: Live Demonstration & 4-Agent Workflow (1:00 - 2:00)
> *"Let's open our live demo featuring the Blue Hydro Flask lost at the Main Library 2nd floor:*
> 1. **Agent 1 (Vision Intake):** Analyzes photos via Google Gemini API to extract standardized visual attributes (navy blue color, Hydro Flask brand, sticker decals, strap) with 94% confidence.
> 2. **Agent 2 (Spatial-Temporal Matcher):** Evaluates all unclaimed items on campus using a deterministic 100-point algorithm (Category 25, Colors/Brand 25, Features 25, Location 15, Time 10). It ranks the Library security item as a **98/100 match**.
> 3. **Agent 3 (Ownership Verifier):** Prompts the claimant for private details (e.g. NASA sticker on base, dent on bottom rim). Expected owner answers are **never** sent to the client; verification happens securely server-side.
> 4. **Agent 4 (Recovery Coordinator):** Upon staff review approval, Agent 4 generates an encrypted single-use pickup pass (`LFD-892-419`). The security officer validates the passcode at handover, updating the item status to **RECOVERED**."*

### Minute 3: Intelligence, Security & Impact (2:00 - 3:00)
> *"Beyond individual claims, our platform provides **Campus Spatial Intelligence** — a local map visualizing report density hotspots, security desk locations, and an **Analytics Dashboard** tracking an 85.7% recovery rate. Built with React, Vite, Node.js/Express, Zod validation, HMAC cryptography, and 32 passing automated Vitest & WCAG accessibility tests."*

---

## 3. 4-Agent Architecture Summary

```
+-----------------------------------------------------------------------+
|                         CENTRAL ORCHESTRATOR                           |
+-------------------+-------------------+-------------------+-----------+
                    |                   |                   |
                    v                   v                   v
            +---------------+   +---------------+   +---------------+
            |    AGENT 1    |   |    AGENT 2    |   |    AGENT 3    |
            | Vision Intake |   | Spatial-      |   |  Ownership    |
            |  (Gemini AI)  |   |  Temporal     |   |   Verifier    |
            +---------------+   +---------------+   +---------------+
                                                            |
                                                            v
                                                    +---------------+
                                                    |    AGENT 4    |
                                                    |   Recovery    |
                                                    |  Coordinator  |
                                                    +---------------+
```

---

## 4. Key Feature Matrix

| Feature Module | Technology / Implementation | Hackathon Highlights |
| :--- | :--- | :--- |
| **Vision Intake (Agent 1)** | Google Gemini API + Heuristic Fallback | Structured JSON attribute extraction & EXIF metadata stripping |
| **100-Point Matcher (Agent 2)** | Deterministic TypeScript Algorithm | 5-part score breakdown & explainable matching factor chips |
| **Private Verification (Agent 3)** | Server-side HMAC Comparison | Zero secret exposure to client; 3-attempt cooldown lockout |
| **Recovery Coordinator (Agent 4)** | State Machine & Pass Generator | Single-use passcode (`LFD-XXX`), QR representation, atomic handover |
| **Campus Intelligence** | Lightweight Local SVG Map Component | Report density heatmap & security desk office lookup |
| **Command Centre** | Real-time Investigation Telemetry | Active cases overview, 4-agent trace logs, duplicate detection |
| **Notification Centre** | Persistent Header Bell Dropdown | Live unread badge count, mark as read, case navigation |
| **Analytics Dashboard** | Database Telemetry Calculation | Recovery rate %, category volume progress bars |

---

## 5. Automated Test Suite & Quality Verification

```bash
# Run Vitest test suite:
node "node_modules/vitest/vitest.mjs" run

# Test Results:
# Test Files: 7 passed (7)
# Tests:      32 passed (32)
```

---

## 6. Vercel Serverless & Production Deployment Setup

- **Frontend Build:** `vite build` outputs static assets to `dist/` with optimized chunk splitting.
- **Serverless API Router:** `api/index.ts` exposes Express endpoints for Vercel Serverless Function deployment.
- **Deployment Config (`vercel.json`):**
```json
{
  "version": 2,
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/index.ts" },
    { "source": "/health", "destination": "/api/index.ts" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
