Read `llms.txt` first and use it as the source of truth for Ripple syntax.

Create a reusable Ripple button component in `src/components/Button.ripple`.

Requirements:
- Use Tailwind for styling
- Use Ripple dynamic `class` composition, not React helpers
- Support props:
  - variant: "primary" | "secondary" | "ghost" | "danger"
  - size: "sm" | "md" | "lg"
  - disabled?: boolean
  - loading?: boolean
  - fullWidth?: boolean
- Use native `<button>`
- Prevent clicks when disabled or loading
- No raw text nodes in templates
- No unsupported Ripple syntax
- Keep classes organized and maintainable
- Include a small demo usage component or usage examples

After writing the file, review it specifically for Ripple syntax mistakes and then run the project validation command.
