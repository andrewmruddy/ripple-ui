# Product Spec: Component Library Architecture and Dynamic Styling Guidelines

## Purpose

This document defines how the UI component library should be structured, how dynamic styling should be managed, and how new components should be designed so the system stays consistent, extensible, and maintainable.

This spec is intentionally framework-agnostic and does not describe implementation syntax for any specific UI framework.

---

# Core Design Principles

## 1. Reuse existing primitives whenever possible

Advanced or compound components should be built from existing base components instead of raw HTML primitives whenever practical.

Examples:
- Tabs triggers should use the shared `Button` component
- Tab panels, dropdown panels, and similar surfaced containers should use the shared `Card` component
- Toast actions should use the shared `Button` component
- Select triggers and dropdown triggers should use the shared `Button` component

The goal is to ensure:
- consistent styling behavior
- consistent interaction patterns
- fewer duplicated style definitions
- fewer one-off implementations

---

## 2. Separate semantic intent from visual language

Components should support at least two styling dimensions:

### Variant
Variant expresses semantic intent.

Typical variants:
- `primary`
- `secondary`
- `ghost`
- `danger`

Variant answers:
- what kind of action or state is this?
- what semantic emphasis should it have?

### Theme
Theme expresses visual language.

Typical themes:
- `default`
- `neobrutalist`

Theme answers:
- what design system should this component look like?

A component API should prefer:

`theme="neobrutalist" variant="primary"`

instead of flattening styles into values like:

`variant="neobrutalist-primary"`

This keeps the system composable and scalable.

---

## 3. Controlled state over hidden internal state

Compound components should prefer controlled APIs where practical.

Examples:
- Tabs should be controlled by a `value`
- Dialog should be controlled by an `open` prop
- Select should be controlled by `open` and selected value
- Toast visibility should be controlled by `open`

This keeps behavior predictable and makes demos, app integration, and debugging much easier.

---

## 4. Compound components should be composable

Larger components should be split into clear structural pieces.

Examples:
- `Card`
- `CardHeader`
- `CardContent`
- `CardFooter`

- `Dialog`
- `DialogHeader`
- `DialogContent`
- `DialogFooter`

- `Tabs`
- `TabsList`
- `TabsTrigger`
- `TabsContent`

This allows:
- flexible composition
- reuse of structure
- easier maintenance
- easier slotting of custom content

---

# Dynamic Styling Rules

## 1. Dynamic styling must be data-driven

Component styling should be based on explicit style maps, not ad hoc conditionals scattered throughout the render tree.

Preferred structure:

- `baseClasses`
- `sizeClasses`
- `themeBaseClasses`
- `themeVariantClasses`
- `disabledClassesByTheme`
- optional state-specific maps where needed

This keeps styles easy to reason about and easy to extend.

---

## 2. Styling should be composed in layers

Every component should build its final appearance from layered style decisions.

Typical order:

1. base layout classes
2. size classes
3. theme base classes
4. theme + variant classes
5. full-width or layout modifiers
6. disabled/open/selected/active state classes

This ensures style logic stays systematic instead of becoming a string-concatenation mess.

---

## 3. Do not encode dynamic style decisions as stale derived values

Props that may change over time must be read directly at the point where styles are applied.

Avoid patterns where styling decisions are computed once and then reused even though the inputs may later change.

Examples of changing props:
- `variant`
- `theme`
- `size`
- `open`
- `selected`
- `activeValue`
- `disabled`

If a style prop can change after mount, styling should be derived directly from the current prop value.

This is especially important for:
- tabs
- dropdowns
- selects
- dialogs
- toasts
- any component used inside controlled compound components

---

## 4. Use shared state semantics consistently

The library should use a consistent mental model for interactive states.

### Common state concepts
- `disabled`
- `loading`
- `open`
- `selected`
- `active`
- `fullWidth`

These state concepts should behave consistently across the system.

Examples:
- `disabled` should always suppress interaction
- `fullWidth` should always expand the component to fill its available width
- `danger` should always convey destructive or warning intent
- `ghost` should always be visually lightweight

---

## 5. Styling maps should be explicit, not inferred

Do not rely on assumptions like:
- "secondary is just lighter primary"
- "danger is just red primary"

Instead, define explicit styles for each variant within each theme.

Preferred structure:

- `themeVariantClasses[theme][variant]`

This makes each theme independently controllable and prevents hidden coupling.

---

# Component API Guidelines

## 1. Shared prop model

Where applicable, components should support a consistent core API.

Common props:
- `variant`
- `size`
- `theme`
- `disabled`
- `fullWidth`

Stateful compound components may also support:
- `open`
- `value`
- `selected`

This consistency reduces cognitive load across the library.

---

## 2. Only add props when they are justified

Do not add extra props by default.

Avoid feature creep such as:
- extra loading systems where not needed
- optional icons everywhere
- ad hoc helper props
- uncontrolled state props when controlled state is sufficient

Each component should begin with a focused minimal API.

The goal is:
- predictable components
- simpler demos
- less maintenance burden

---

## 3. Prefer semantic wrappers over one-off options

When a structural concept exists, create a dedicated component instead of encoding it into many props.

Examples:
- prefer `CardHeader` over a `header` string prop
- prefer `DialogFooter` over a `footerActions` prop
- prefer `Field`, `Label`, `HelperText`, `ErrorMessage` as separate composable pieces

This keeps components flexible and easier to compose.

---

# Library Structure Guidelines

## 1. Build the system in layers

The component library should evolve in layers:

### Layer 1: Core primitives
Examples:
- Button
- Input
- Card
- Label
- Field
- HelperText
- ErrorMessage

### Layer 2: Compound primitives
Examples:
- Dialog
- DropdownMenu
- Select
- Tabs
- Toast

### Layer 3: Shared behavior primitives
Examples:
- Popover
- Portal-managed overlays
- shared positioning systems
- listbox/menu patterns

### Layer 4: Application-oriented components
Examples:
- Command palette
- Sidebar
- Data table
- multi-step form structures

The goal is to build from stable primitives upward rather than making every new component custom from scratch.

---

## 2. Reuse surface components for surfaced UI

Any component that displays a surfaced panel, popover, or container should reuse common surface styling patterns.

Examples:
- dropdown panel
- select content
- tab content
- dialog body
- toast surface

This is why `Card` is a useful primitive: it gives the system a shared container language.

---

## 3. Reuse trigger/action components for controls

Anything that behaves like a clickable action should prefer the shared `Button` component where feasible.

Examples:
- tab triggers
- dropdown triggers
- select triggers
- toast actions
- dialog footer actions

This ensures:
- active/focus/disabled behavior stays aligned
- theme and variant rules stay centralized
- improvements to button styling benefit the whole library

---

# Theme System Guidelines

## 1. Themes should define visual language, not behavior

A theme should affect appearance, not semantics.

Examples of theme differences:
- border style
- shadow style
- typography weight
- rounding
- hover motion
- background style

A theme should not change:
- what `danger` means
- what `disabled` means
- what `open` means
- what `selected` means

Those meanings should stay stable across themes.

---

## 2. Each theme should feel intentionally designed

A theme should not be a small tweak of another theme.

For example:

### Default theme
- softer radii
- lighter shadows
- more neutral backgrounds
- standard readable typography

### Neobrutalist theme
- hard edges
- heavy borders
- stronger shadows
- louder contrast
- heavier type treatment

Each theme should feel coherent as a system.

---

# Demo Guidelines

## 1. Every component should ship with a demo

Each component should include a demo that shows:

1. variants
2. sizes
3. states
4. theme differences
5. interactive behavior where relevant

This makes the component easier to verify and easier to evolve.

---

## 2. Demos should use a consistent structure

Each demo should follow a familiar structure so the entire component library feels cohesive.

Recommended structure:
- default theme section
- neobrutalist theme section
- within each section:
  - variants row
  - sizes row
  - states group
  - live state display if relevant

This consistency makes it easier to spot regressions and compare components.

---

## 3. Demo state should be independently controlled per example group

Do not reuse a single tracked state across multiple independent demo groups when that causes visual confusion.

Examples:
- each tab group should have its own selected value
- each dialog example should have its own open state
- each dropdown/select instance should have its own open state when shown as separate demos

The demo should clearly communicate which trigger corresponds to which state.

---

# Accessibility and Behavior Guidelines

## 1. Shared state should affect both style and behavior

When a component is:
- disabled
- selected
- active
- open

the visual state and behavioral state should align.

Examples:
- disabled should look disabled and block interaction
- selected tab should visibly appear selected
- open dropdown should visibly appear open
- active trigger should visually match its associated content

---

## 2. Start simple, then add richer accessibility later

The library should begin with clear structural semantics and consistent controlled behavior.

Examples:
- proper button semantics for actions
- proper dialog roles for dialogs
- proper tab roles for tab systems

Advanced systems like:
- focus traps
- roving tabindex
- keyboard navigation
- typeahead
- screen-reader refinements

can be added incrementally after the visual and architectural system is stable.

---

# Design Review Checklist for New Components

Before adding a component, verify:

- Is this built from existing primitives where appropriate?
- Does it use the shared `variant` / `size` / `theme` model where applicable?
- Are dynamic styles composed through explicit style maps?
- Does it avoid stale derived styling state?
- Does it use controlled state where that makes sense?
- Is the API minimal and composable?
- Does it have a matching demo?
- Does the demo clearly show variants, sizes, states, and themes?
- Does it visually align with the rest of the system?
- Does it avoid inventing a one-off architecture?

---

# Strategic Direction

The library should move from:

`component-driven`

toward:

`primitive-driven`

This means:

- core primitives define the visual and interaction language
- compound components are assembled from those primitives
- shared systems like surfaces, triggers, overlays, and positioning are reused
- new components feel like natural extensions of the system instead of isolated implementations

This is the standard needed for a cohesive design system rather than just a collection of standalone components.