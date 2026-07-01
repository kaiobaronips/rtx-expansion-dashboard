# CRM Dashboard Specification

Source design language: Attio-inspired Figma Design System  
Target stack: Next.js 16.2.9, React 19.2.4, TypeScript 5, Tailwind CSS 4, Radix UI.

This document defines the implementation target for a CRM-style dashboard using the extracted Design System. Use this as the build brief for Codex.

---

## 1. Objective

Build a professional CRM dashboard with a clean B2B SaaS visual language. The dashboard should look consistent with the supplied Figma Design System while being optimized for operational use: pipeline visibility, accounts, contacts, activity, tasks and revenue metrics.

The dashboard should prioritize:

1. Fast scanning of key metrics.
2. Clear navigation.
3. Dense but readable data tables.
4. Reusable UI components.
5. Accessible Radix primitives.
6. Responsive behavior across desktop, tablet and mobile.

---

## 2. Required Project Files

Add these files to the project:

```txt
/docs/design-system.md
/docs/dashboard-spec.md
/src/styles/tokens.css
```

Then import the tokens from the global stylesheet.

Recommended `app/globals.css` structure for Tailwind CSS 4:

```css
@import "tailwindcss";
@import "../src/styles/tokens.css";
```

If your project uses `src/app/globals.css`, adjust the import path:

```css
@import "tailwindcss";
@import "../styles/tokens.css";
```

Use whichever path matches the repository structure.

---

## 3. Recommended File Architecture

```txt
src/
  app/
    dashboard/
      page.tsx
      loading.tsx
      error.tsx
  components/
    ui/
      avatar.tsx
      badge.tsx
      button.tsx
      card.tsx
      dialog.tsx
      input.tsx
      select.tsx
      separator.tsx
      tabs.tsx
      tooltip.tsx
    dashboard/
      activity-feed.tsx
      chart-card.tsx
      crm-table.tsx
      dashboard-header.tsx
      dashboard-shell.tsx
      filter-bar.tsx
      metric-card.tsx
      pipeline-card.tsx
      sidebar.tsx
      task-list.tsx
  lib/
    dashboard-data.ts
    formatters.ts
  styles/
    tokens.css
```

Rules:

- `components/ui` contains primitives and reusable building blocks.
- `components/dashboard` contains composed business components.
- Radix wrappers belong in `components/ui`.
- Dashboard mock data belongs in `src/lib/dashboard-data.ts` until connected to a real API.

---

## 4. Dashboard Page Structure

Main route:

```txt
/dashboard
```

Required layout:

```txt
DashboardShell
├── Sidebar
├── Main Area
│   ├── DashboardHeader
│   ├── FilterBar
│   ├── KPI Metrics Grid
│   ├── Primary Content Grid
│   │   ├── Pipeline Overview
│   │   ├── Revenue / Activity Chart
│   │   └── Task List or Activity Feed
│   └── Accounts / Deals Table
```

---

## 5. App Shell

### 5.1 Sidebar

Desktop:

- Width: `264px`
- Background: `var(--ds-color-surface)`
- Border-right: `1px solid var(--ds-color-border)`
- Padding: `16px`
- Fixed height: `100vh`
- Logo area: `56px`
- Nav item height: `40px`
- Nav radius: `8px`

Required nav items:

1. Dashboard
2. Pipeline
3. Accounts
4. Contacts
5. Tasks
6. Reports
7. Settings

Active item:

- Background: `var(--ds-color-primary-soft)`
- Text/icon: `var(--ds-color-primary)`
- Font weight: `500` or `600`

Collapsed tablet:

- Width: `80px`
- Icon-only items
- Use Radix Tooltip for labels

Mobile:

- Sidebar opens as drawer using Radix Dialog.

### 5.2 Header

Desktop:

- Height: `72px`
- Background: `var(--ds-color-surface)`
- Border-bottom: `1px solid var(--ds-color-border)`
- Padding horizontal: `24px`

Header content:

- Page title
- Optional breadcrumb
- Search input
- Create button
- Notification icon
- User avatar

Mobile:

- Height: `64px`
- Show menu button, page title and primary action icon.
- Search can collapse into an icon or a row below the header.

---

## 6. Filter Bar

Place below header and above KPI cards.

Required controls:

- Date range select
- Pipeline/stage select
- Owner select
- Search field
- More filters dialog button

Use Radix Select for dropdowns and Radix Dialog for advanced filters.

Visual rules:

- Height: `40px` controls.
- Gap: `12px`.
- Wrap on smaller screens.
- Use `var(--ds-radius-sm)` and `var(--ds-color-border-strong)`.

---

## 7. KPI Metrics Grid

Desktop:

- 4 cards across.
- Gap: `24px`.
- Card padding: `24px`.

Tablet:

- 2 cards across.

Mobile:

- 1 card per row.

Required metrics:

1. Total pipeline value
2. New leads
3. Conversion rate
4. Tasks due today

Metric Card structure:

```txt
MetricCard
├── Label
├── Value
├── Delta Badge
└── Optional mini chart/icon
```

Visual rules:

- Label: Body XS, muted foreground.
- Value: Heading MD or Heading LG.
- Delta badge: small pill, neutral/blue/status color.
- Icon area: 40px square, blue soft background.

---

## 8. Primary Content Grid

Desktop layout:

```txt
12-column grid
├── PipelineCard: span 5
├── ChartCard: span 7
├── ActivityFeed or TaskList: span 4
├── CRMTable: span 8 or full width below
```

Alternative:

- Chart card spans 8 columns.
- Activity feed spans 4 columns.
- CRM table spans 12 columns below.

### 8.1 Pipeline Overview

Show deal stages:

1. Lead
2. Qualified
3. Proposal
4. Negotiation
5. Won

Each stage row should include:

- Stage name
- Deal count
- Total value
- Progress bar

Use blue for active/progress. Use neutral muted bars for inactive states.

### 8.2 Chart Card

Recommended chart:

- Revenue over time
- Leads created over time
- Conversion by stage

Chart rules:

- Use neutral grid lines.
- Main series: Blue 600.
- Secondary series: Blue 400 or Blue 300.
- Avoid rainbow color palettes.
- Use `Body XS` for axis labels.

If no charting library is present, implement a simple CSS/SVG placeholder first. Do not introduce a new dependency without explicit approval unless the repo already has one.

### 8.3 Activity Feed

Show recent CRM activity:

- New contact created
- Deal moved stage
- Note added
- Task completed
- Email opened

Visual rules:

- Timeline dots: 8px.
- Item spacing: 16px.
- Timestamp: Body XS, subtle foreground.

---

## 9. CRM Data Table

The dashboard must include a table for accounts, contacts or deals.

Recommended columns:

1. Company / Contact
2. Owner
3. Stage
4. Value
5. Last activity
6. Next task
7. Status
8. Actions

Table visual rules:

- Header height: `44px`
- Row height: `56px`
- Header text: Body XS, muted, uppercase optional.
- Cell text: Body SM.
- Border-bottom: `var(--ds-color-border)`.
- Row hover: `var(--ds-color-surface-muted)` or `var(--ds-color-primary-soft)` with low emphasis.
- Selected row: `var(--ds-color-primary-soft)`.

Mobile behavior:

- Prefer horizontal scroll for dense tables.
- If building a mobile-first CRM view, convert rows into cards.

---

## 10. Required UI Components

Implement or verify these components:

### Button

Props:

```ts
type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg" | "icon";
```

Rules:

- Use `button` semantics.
- Support `disabled`.
- Support left/right icon composition.
- Use focus-visible ring.

### Card

Props:

```ts
type CardVariant = "default" | "muted" | "interactive";
```

Subcomponents:

- Card
- CardHeader
- CardTitle
- CardDescription
- CardContent
- CardFooter

### Badge

Props:

```ts
type BadgeVariant = "neutral" | "blue" | "success" | "warning" | "danger";
```

### Input

Rules:

- Height: 40px.
- Radius: 8px.
- Border strong.
- Focus ring blue.

### Select

Use Radix Select.

Required:

- SelectTrigger
- SelectContent
- SelectItem
- SelectValue

### Dialog

Use Radix Dialog.

Required:

- Dialog
- DialogTrigger
- DialogContent
- DialogHeader
- DialogTitle
- DialogDescription
- DialogFooter

### Tabs

Use Radix Tabs.

Required:

- Tabs
- TabsList
- TabsTrigger
- TabsContent

### Tooltip

Use Radix Tooltip.

Required:

- TooltipProvider
- Tooltip
- TooltipTrigger
- TooltipContent

---

## 11. Loading, Empty and Error States

### Loading

Use skeletons, not spinners, for dashboard content.

Required loading areas:

- Metric cards skeleton
- Chart skeleton
- Table row skeleton

### Empty State

For empty CRM states:

- Icon or simple illustration
- Clear title
- One-sentence explanation
- Primary action button

Example:

```txt
No deals yet
Create your first deal or import contacts to start tracking your pipeline.
[Create deal]
```

### Error State

For fetch/render errors:

- Short title
- Actionable description
- Retry button

Use destructive color minimally.

---

## 12. Responsiveness

Breakpoints:

- Mobile: `< 768px`
- Tablet: `768px – 1023px`
- Desktop: `>= 1024px`
- Wide: `>= 1280px`

Rules:

- Desktop uses full app shell with sidebar.
- Tablet collapses sidebar to icon rail.
- Mobile uses header menu + drawer.
- KPI cards collapse from 4 → 2 → 1 columns.
- Main grid collapses to single column on mobile.
- Data table should scroll horizontally or convert to cards.

---

## 13. Accessibility Requirements

1. All icon-only buttons must include `aria-label`.
2. All form controls must have accessible names.
3. Use Radix primitives for Dialog, Select, Tabs and Tooltip.
4. Keyboard navigation must work for nav, filters, dialogs and menus.
5. Preserve visible focus styles.
6. Use semantic table markup for data tables.
7. Do not rely only on color to communicate status.

---

## 14. Performance Requirements

1. Prefer React Server Components for the page shell where possible.
2. Use client components only for interactions: Radix controls, filters, charts and dialogs.
3. Avoid unnecessary client boundaries around the entire page.
4. Keep mock data static until real API integration exists.
5. Do not add new packages unless necessary.
6. If adding a chart library, confirm the project does not already have one.

---

## 15. Codex Implementation Prompt

Use this prompt inside Codex after adding the three files.

```txt
Read these files first:
- docs/design-system.md
- docs/dashboard-spec.md
- src/styles/tokens.css

Build a CRM dashboard in Next.js 16, React 19, TypeScript 5 and Tailwind CSS 4 using the extracted Attio-inspired Design System.

Requirements:
1. Import src/styles/tokens.css into the global stylesheet.
2. Create reusable UI components in src/components/ui.
3. Use Radix UI for Dialog, Select, Separator, Tabs and Tooltip.
4. Create dashboard components in src/components/dashboard.
5. Implement /dashboard with sidebar, header, filter bar, KPI metric cards, pipeline overview, chart card, activity feed/task list and CRM data table.
6. Use only design tokens from tokens.css for colors, typography, spacing, radius, borders and shadows.
7. Do not hardcode arbitrary colors or spacing values.
8. Make the layout responsive for desktop, tablet and mobile.
9. Add loading, empty and error states.
10. Keep TypeScript types strict and reusable.
11. Do not introduce new dependencies unless required. If a chart library is missing, use a simple SVG/CSS placeholder.
12. Run lint, typecheck and build. Fix all errors before finishing.

At the end, summarize:
- Files created
- Files changed
- How to run locally
- Any assumptions made
```

---

## 16. Visual Acceptance Checklist

Before considering the task complete, verify:

- The dashboard uses Inter.
- The primary color is `#266DF0`.
- Cards use white surface, subtle border and 16px radius.
- Buttons use 8px radius and 40/48px heights.
- Sidebar active item uses soft blue background.
- Header is clean and bordered.
- Tables are readable and compact.
- Blue is used sparingly.
- Mobile layout works without broken overflow except intentional table scroll.
- Focus states are visible.
- There are no random hardcoded visual values outside tokens.
