## 📊 Chart Components Specification (Ripple + Vega-Lite)

This document defines the **data contracts**, **usage patterns**, and **design intent** for chart components built on top of the `VegaLiteChart` base component.

These patterns are **framework-agnostic** and apply to any reactive visualization system.

---

# 1. Core Principles

### 1.1 Data-In → Spec → Render

All charts follow this pipeline:

1. **Input Data (plain objects)**
2. **Spec Builder (pure function)**
3. **Renderer (VegaLiteChart)**

Charts should:

* Avoid mutating input data
* Derive all visualization behavior from props
* Be deterministic and serializable

---

### 1.2 Reactive Boundary

Charts should only re-render when **inputs change**, not internal lifecycle:

* `data`
* `fields`
* `theme`
* `dimensions`
* explicit `refreshKey`

Avoid implicit reactivity (e.g., deep mutation, side effects).

---

### 1.3 Data Shape Convention

All charts accept:

Record<string, unknown>[]

Example:

[
{ step: 'Load', seconds: 22 },
{ step: 'Inspect', seconds: 15 }
]

No class instances, no nested structures unless explicitly supported.

---

# 2. Base Component

## VegaLiteChart

### Responsibilities

* Merge spec + data + theme
* Manage lifecycle (mount, destroy, re-render)
* Handle loading / empty / error states
* Provide consistent rendering API

### Required Inputs

| Prop | Type                | Description    |
| ---- | ------------------- | -------------- |
| spec | VisualizationSpec   | Vega-Lite spec |
| data | array or { values } | Inline dataset |

### Optional Inputs

| Prop           | Description            |
| -------------- | ---------------------- |
| theme          | Visual theme           |
| width / height | Layout control         |
| actions        | Vega actions menu      |
| renderer       | svg or canvas          |
| refreshKey     | Forces re-render       |
| loading        | External loading state |

---

# 3. Chart Components

Each chart is a thin wrapper around VegaLiteChart.

---

## 3.1 Bar Chart

### Use Cases

* Step durations
* Counts by category
* Opportunity sizing
* Breakdown comparisons

### Data Shape

[
{ category: 'A', value: 10 },
{ category: 'B', value: 20 }
]

### Props

| Prop         | Description             |
| ------------ | ----------------------- |
| xField       | Category axis           |
| yField       | Measure                 |
| stackField?  | Enables stacked/grouped |
| stackOffset? | zero, normalize, etc.   |

### Modes

| Mode    | Behavior              |
| ------- | --------------------- |
| Single  | One bar per category  |
| Stacked | Segments per category |
| Grouped | Side-by-side bars     |

### Example

<BarChart
data={data}
xField="station"
yField="seconds"
stackField="category"
/>

---

## 3.2 Line Chart

### Use Cases

* Trends over time
* Throughput
* Before/after comparisons

### Data Shape

[
{ time: '08:00', value: 12 },
{ time: '09:00', value: 18 }
]

### Props

| Prop             | Description     |
| ---------------- | --------------- |
| xField           | Time / sequence |
| yField           | Measure         |
| showPoints?      | Show markers    |
| showAverageRule? | Add mean line   |

---

## 3.3 Histogram

### Use Cases

* Distribution analysis
* Variation / spread
* Cycle time clustering

### Data Shape

[
{ value: 10 },
{ value: 12 },
{ value: 18 }
]

### Props

| Prop     | Description   |
| -------- | ------------- |
| field    | Numeric field |
| maxBins? | Bin count     |

---

## 3.4 Scatter Plot

### Use Cases

* Correlation analysis
* Process comparisons
* Tradeoff analysis

### Data Shape

[
{ x: 10, y: 20 },
{ x: 15, y: 18 }
]

### Props

| Prop   | Description |
| ------ | ----------- |
| xField | X axis      |
| yField | Y axis      |

---

## 3.5 Pie / Donut Chart

### Use Cases

* Composition
* Proportional breakdown
* Category share

### Data Shape

[
{ category: 'A', value: 40 },
{ category: 'B', value: 60 }
]

### Props

| Prop          | Description    |
| ------------- | -------------- |
| categoryField | Slice grouping |
| valueField    | Slice size     |
| innerRadius?  | Donut mode     |

---

## 3.6 Pareto Chart

### Use Cases

* Root cause prioritization
* Defect analysis
* Waste ranking

### Data Shape

[
{ category: 'Error A', count: 50 },
{ category: 'Error B', count: 30 }
]

### Behavior

* Categories sorted descending
* Cumulative % line overlays bars

### Props

| Prop         | Description            |
| ------------ | ---------------------- |
| seriesField? | Enables stacked Pareto |
| columnMode?  | single or stacked      |

---

# 4. Data Transformation Patterns

## 4.1 Aggregation

Handled either:

* inside Vega (aggregate)
* or precomputed in JS (preferred for complex charts like Pareto)

---

## 4.2 Sorting

### Recommended Approach

* Compute order in JS
* Pass explicit sort array

Example:

sort: ['A', 'B', 'C']

Avoid relying on implicit aggregation sorting in layered charts.

---

## 4.3 Derived Metrics

Examples:

* cumulative %
* averages
* binning

Rule:

If the logic is business-critical → compute outside Vega

---

# 5. Theming

Themes are applied via:

getChartConfig(theme)
getChartPalette(theme)

### Responsibilities

* color scales
* typography
* stroke styles
* background

Charts should not hardcode colors.

---

# 6. Rendering Lifecycle

## 6.1 Safe Rendering Pattern

* Destroy previous chart before rendering
* Use render tokens to avoid race conditions
* Avoid deep reactive loops

---

## 6.2 Re-render Triggers

Charts should re-render only when:

* data reference changes
* spec inputs change
* refreshKey changes

---

# 7. Anti-Patterns

Avoid:

* Mutating data in-place
* Using reactive effects for derived data
* Letting Vega implicitly control sort logic in complex charts
* Passing unstable object references without refreshKey

---

# 8. Design Philosophy

### 8.1 Declarative API

You describe what the chart is, not how to render it.

### 8.2 Data-Driven Rendering

Charts are a pure function of:

(data, config) → visualization

### 8.3 Predictable Reactivity

Explicit triggers > implicit effects

---

# 9. Example End-to-End

const data = [
{ station: 'A', category: 'Value Add', seconds: 40 },
{ station: 'A', category: 'Walking', seconds: 10 }
];

<BarChart
data={data}
xField="station"
yField="seconds"
stackField="category"
theme="default"
/>

---

# 10. Extension Guidelines

To build a new chart:

1. Define data contract
2. Create pure spec builder
3. Pass spec into VegaLiteChart
4. Add refreshKey if needed

---

If you want next step:

Add composed dashboards (multi-chart layouts + shared filters) — this is where this architecture compounds.
