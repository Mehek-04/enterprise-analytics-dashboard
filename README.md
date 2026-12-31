# Enterprise Analytics Dashboard

A responsive business analytics interface built with **React, TypeScript, Vite and Recharts**. The dashboard turns synthetic business data into KPI summaries, revenue trends, channel comparisons and recent-order views.

**Live demo:** https://enterprise-analytics-dashboard-delta.vercel.app  
**Source:** https://github.com/Mehek-04/enterprise-analytics-dashboard

## Product capabilities
- KPI cards with period-over-period indicators.
- Revenue trend visualization and channel breakdown.
- Recent-orders table with status labels.
- Date-range selection and responsive layout.
- Typed sample data kept separate from presentation components.

## Engineering highlights
- React component composition and TypeScript types.
- Data visualization with Recharts.
- Responsive dashboard layout.
- Production build and TypeScript validation through Vite.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Validate a production build
```bash
npm run build
npm run preview
```

## Data integrity
All displayed business metrics are synthetic demonstration data. The dashboard is not connected to a real business, customer account or production database. Values are illustrative, not business performance claims.

## Current scope and next engineering steps
The current version is a frontend analytics prototype. A production version would need an authenticated data API, documented metric definitions, server-side authorization, loading/error/empty states and integration tests against representative API responses.

## Interview discussion
Be ready to explain how chart data is shaped, how TypeScript reduces UI data errors, and how the dashboard could handle large datasets without moving aggregation into the browser.
