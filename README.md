# Ripple UI

Ripple UI is a local component library and demo application built with Ripple, TypeScript, Vite, Tailwind CSS, and Vega-Lite.

The repo is no longer a minimal starter template. It currently functions as:

- A sandbox for building reusable Ripple UI primitives
- A routed demo app for exercising those components in isolation
- A chart showcase for Vega-Lite based visualizations
- A design-system exploration space with multiple visual themes

## What Is In This Repo

The app is organized around demo routes in `src/routes` and reusable components in `src/components`.

Current component coverage includes primitives and composites such as:

- Button
- Input
- Textarea
- Accordion
- Alert
- Badge
- Breadcrumb
- Card
- Checkbox
- Combobox
- Command palette
- Context menu
- Date picker
- Date range picker
- Description list
- Dialog
- Dropdown menu
- Field
- Popover
- Progress
- Radio group
- Range slider
- Select
- Sheet
- Sidebar
- Skeleton
- Split panel
- Stat card
- Stepper
- Switch
- Table
- Tabs
- Toast
- Tooltip
- Avatar

Current chart/demo coverage includes:

- Area chart
- Bar chart
- Box plot
- Bullet chart
- Control chart
- EWMA chart
- Funnel chart
- Gantt chart
- Heat map
- Histogram
- Line chart
- Pareto chart
- Pick chart
- Pie chart
- Scatter plot
- Vega-Lite demo

## Tech Stack

- Ripple
- TypeScript
- Vite
- Tailwind CSS v4
- `ripple-router`
- Vega
- Vega-Lite
- `vega-embed`

## Project Structure

```text
src/
  components/        Reusable UI primitives and chart components
  routes/            Routed demo pages for components and charts
  assets/            Static assets
  App.ripple         Top-level route registration
  index.ts           App mount entrypoint
  index.css          Tailwind import/config entry

llms/
  chart-spec.md      Chart architecture and data-shape guidance
  styling-guide.md   Component API and styling-system guidance
```

## Running The App

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

The Vite dev server is configured for port `3000`.

Build for production:

```bash
npm run build
```

Preview a production build:

```bash
npm run serve
```

## Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the app for production
- `npm run serve` - Preview the production build
- `npm run lint` - Run ESLint
- `npm run format` - Format the repo with Prettier
- `npm run format:check` - Check formatting without writing changes

## Current State

This project is actively evolving and is best understood as a working UI lab rather than a finished published library.

At the time of this update:

- The route table in `src/App.ripple` exposes many component and chart demos
- The `/showcase` route provides a more curated component browsing experience
- The home page still resembles the original Ripple starter page and has not yet been turned into a true documentation landing page
- Lint and formatting are not yet clean across the repo
- Production build compatibility currently needs attention due to a Ripple runtime/plugin mismatch

## Notes For Contributors

- Ripple component files use the `.ripple` extension
- Prettier is configured with the Ripple plugin
- Tailwind is loaded through `src/index.css` and `tailwind.config.ts`
- The docs in `llms/` capture intended architecture for styling and chart components

## Recommended Next Improvements

- Replace the template-like home page with a real library index
- Clean up lint issues, especially tracked-value unboxing errors
- Resolve the current production build failure
- Add documentation for each component API and route
- Split the showcase into clearer navigation groups for primitives, overlays, forms, layout, and charts
