# Ripple component generation rules

This repo uses Ripple TS, not React, Svelte, or Solid.

## Syntax rules
- Components must use `component Name(props: Type) { ... }`
- Do not use React function-component patterns
- Do not return JSX from functions
- Template syntax may only appear inside component bodies
- All text content in templates must be wrapped in expressions, e.g. `{"Label"}` not raw text
- Use Ripple event syntax like `onClick`
- Use Ripple dynamic `class` support with arrays/objects when composing Tailwind classes
- Prefer small, reusable components in `.ripple` files

## Styling rules
- Styling is Tailwind-first
- Prefer class composition over inline styles
- For variants and sizes, compose classes in a predictable utility or local constants
- Support dynamic styling through Ripple's `class={...}` object/array syntax
- Avoid giant unreadable one-line class strings when variants are involved
- Prioritize accessible focus states, disabled states, and hover/active styles

## Button component standards
- Every button component should support:
  - `variant`
  - `size`
  - `disabled`
  - `loading`
  - `fullWidth`
  - optional `leftIcon` / `rightIcon` slot strategy if needed
- Buttons should preserve native button semantics unless explicitly building a polymorphic component
- Loading state should visually communicate busy state and prevent duplicate clicks
- Disabled and loading states must be reflected in classes and behavior

## Output requirements
- Generate production-ready Ripple code
- Do not invent unsupported Ripple syntax
- Before finalizing, review code for Ripple-specific mistakes:
  - raw text nodes
  - JSX outside components
  - React idioms
  - invalid prop destructuring that breaks reactivity
- After edits, run the relevant repo validation commands when available