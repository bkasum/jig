# Jig conventions

For coding agents working in a project that uses Jig.

- **Colors:** use theme classes (`bg-background`, `text-muted-foreground`, `border-border`). Use `/60` for opacity. Never write hex, rgb, hsl or oklch outside the theme file.
- **Sizes:** use scale steps (`p-3`, `text-sm`, `rounded-lg`). No `p-[13px]`.
- **Motion in CSS:** `duration-fast`, `ease-enter`.
- **Motion in GSAP:** import `duration`, `ease` and the recipes from `motion.js`. Use `move()` instead of `gsap.to()` so reduced motion is respected.
- **Recipes on elements:** Svelte uses `{@attach cascade()}`. React uses `ref={useRecipe(cascade())}`, one hook per element, at the top level of the component.
- **Eases:** `enter` for arriving, `exit` for leaving, `standard` for moving on screen, `spring` for answering a touch.
- **Components:** use what is in `components/ui` before building something new.
- **New tokens:** add to `:root` and `.dark`, then wire it in `@theme inline`. Ask a person first.
- **Lint errors:** pick a token by meaning, not by nearest color. Do not disable a rule without a reason in the comment.

Before finishing, run `npx eslint .` and leave zero errors.

## Working on this repo

`npm test` checks contrast, that `motion.js` matches `layout.css`, and that `registry/` is current. The docs page is Svelte. React components live in `react/ui`, and both versions must exist. After changing a token or component, run `npm run registry`.
