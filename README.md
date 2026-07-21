# Analytics Settings Dashboard

A pixel-oriented recreation of the "Settings" analytics dashboard design (LLM cost analysis, usage, and productivity overview), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** lucide-react

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout, global font/background
    page.tsx            # Dashboard page — composes all sections
    globals.css         # Tailwind entrypoint
  components/
    Panel.tsx            # Reusable card/section wrapper (title + content)
    StatCard.tsx          # Gradient KPI pill (top row)
    FilterBar.tsx         # Timeline / LLM / Sort-by filter controls
    QuickChecks.tsx        # Progress-bar list (Deployed via API, Downtime, Guardrail Hits)
    GuardrailOverview.tsx   # Deployment cost + hallucination stat tiles
    TotalSolutionsTable.tsx # Solutions data table
    ProductivityImpact.tsx  # Time spent / reports / PPT metrics with trend
    Collaborations.tsx      # Shared-with / shared-by / team members list
    charts/
      LLMCostChart.tsx           # Stacked bar chart (GPT 3.0 vs Gemini)
      ActivityTrendChart.tsx     # Area/line trend chart
      AverageLatencyGauge.tsx    # Half-donut gauge
      ModelTokenUsageChart.tsx   # Donut chart with legend
  data/
    mockData.ts          # Mock data matching the design (swap for API data)
  types/
    dashboard.ts          # Shared TypeScript interfaces
```

Each panel is a small, typed, reusable component that only receives data via props — swapping `mockData.ts` for a real API response (e.g. in a Server Component or a `fetch` call) requires no changes to the presentational components.

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm (or yarn/pnpm)

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Notes

- All figures (costing, tokens used, solutions table, latency, token usage split, etc.) are mock data in `src/data/mockData.ts`, structured to closely mirror the values in the provided design reference.
- The layout is fully responsive: the three-column desktop layout collapses to a single column on smaller viewports.
- Component state (filter selections) is managed locally with React state; wire `FilterBar`'s `onChange` callbacks to a data-fetching layer to make the filters live.
