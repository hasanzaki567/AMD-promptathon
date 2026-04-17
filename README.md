# 🛍️ ShopSense AI — Intelligent Retail Assistant

> Built for AMD Slingshot Prompt-a-Thon | Retail & E-Commerce Vertical

## Chosen Vertical
**Retail & E-Commerce** — An intelligent solution that enhances the shopping experience and optimizes retailer operations using AI personalization, automation, and Google Services.

## Approach & Logic

ShopSense AI operates on three intelligent modules:

**1. Product Recommender**
Uses a weighted scoring algorithm (category 40%, price fit 30%, rating 20%, brand 10%) to filter and rank products, then enriches each result with a Gemini-generated explanation tailored to the user's stated needs.

**2. Inventory Alert System**
Reads live inventory data and classifies stock levels into CRITICAL (<5 units), WARNING (<threshold), and OK. Automatically syncs alerts to Google Sheets for retailer visibility.

**3. Customer Query Assistant**
Uses Gemini 1.5 Flash with store policy context injected at runtime to answer customer questions about returns, shipping, and products — accurately and empathetically.

## Antigravity Skills Architecture
This project uses three custom Agent Skills (`.agent/skills/`) following the progressive disclosure pattern — skills are only loaded into agent context when relevant, keeping the AI focused and token-efficient.

| Skill | Trigger | Purpose |
|---|---|---|
| product-recommender | User asks for product suggestions | Filters + scores + explains recommendations |
| inventory-alert | Retailer asks about stock | Classifies stock, runs Python audit script |
| customer-query | Customer asks a question | Policy-aware, empathetic query resolution |

## Google Services Used
- **Gemini 1.5 Flash API** — Core AI reasoning for recommendations and queries
- **Google Sheets API** — Retailer inventory alert dashboard (auto-appends alerts)
- **Google Auth (googleapis)** — Secure service account authentication

## How to Run

```bash
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm start
# Visit http://localhost:3000
```

## Run Tests
```bash
npm test
```

## Assumptions
- Product catalog is pre-seeded; in production this syncs from a database
- Google Sheets integration requires a service-account.json (optional, gracefully skipped if absent)
- Gemini API key required for AI features; input validation works without it
- Rate limiting is set to 100 requests/15min globally, 20/min on strict routes

## Security Measures
- Helmet.js for HTTP security headers
- Input validation and length limits on all endpoints
- Rate limiting to prevent abuse
- API key middleware (optional, configurable)
- .env and service account excluded from git
