# Jig Design System

**[jig-design-system.vercel.app](https://jig-design-system.vercel.app)**

In a workshop, a jig is a reusable template. It guides the cut, so anyone you hand it to gets the same result, every time.

Jig does that for interfaces. It's a design system for Svelte and React, built on shadcn and GSAP, that you copy into a project, hand to a teammate or an agent, and repeat. Color, shape and motion live in one CSS file, and a linter rejects anything that isn't in it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/dark.png">
  <img src="docs/light.png" alt="The Jig docs page. A Publish button drawn at large scale with guide lines marking its height, padding and corner radius.">
</picture>

## Install

**Svelte** (needs `npx shadcn-svelte@latest init`)

```sh
npx shadcn-svelte@latest add https://raw.githubusercontent.com/bkasum/jig/main/registry/all.json
npm install -D eslint github:bkasum/jig
```

**React** (needs React 19 and `npx shadcn@latest init`)

```sh
npx shadcn@latest add https://raw.githubusercontent.com/bkasum/jig/main/registry/react/all.json
npm install -D eslint github:bkasum/jig
```

The first line adds the theme, `motion.js` and the components to your repo, so you own them. It asks before changing your CSS. The second adds the linter. With bun, use `bunx` and `bun add -d`.

```js
// eslint.config.js
import jig from '@bkasum/jig';

export default jig({ theme: 'src/routes/layout.css' }); // or src/index.css, app/globals.css
```

**Using a coding agent?** Paste this instead:

> Set up https://github.com/bkasum/jig in this project. Commit first, then follow the Install section of the README, adding `-y -o` to the shadcn command so it doesn't wait for a keypress. That replaces the theme values and any shadcn components with the same names, so tell me if I have customized them. Then follow AGENTS.md. Fix every lint error with a token, and ask me before adding a new one.

## Rules

| Rule | Rejects | Wants |
| --- | --- | --- |
| <a id="no-raw-color"></a>`no-raw-color` | `bg-[#0a0a0a]`, `color: rgb(…)` | `bg-background` |
| <a id="no-palette-class"></a>`no-palette-class` | `text-gray-500` | `text-muted-foreground` |
| <a id="no-arbitrary-value"></a>`no-arbitrary-value` | `p-[13px]` | `p-3` |
| <a id="no-raw-motion"></a>`no-raw-motion` | `duration: 0.35`, `ease-out` | `duration.slow`, `ease-enter` |

They run on Svelte, TypeScript, JSX and CSS. `--fix` only swaps a value when the result is pixel-identical. Everything else is a suggestion, and color suggestions are the closest token by eye, measured in OKLab.

## Motion

The same tokens work as Tailwind classes and in GSAP.

```svelte
<script>
  import { cascade, duration, ease, move } from '#lib/motion.js';
</script>

<ul {@attach cascade()}>…</ul>
<button onclick={(e) => move(e.currentTarget, { y: -4, duration: duration.fast, ease: ease.spring })}>Lift</button>
```

```tsx
import { useRecipe } from "@/hooks/use-recipe"
import { cascade } from "@/lib/motion"

<ul ref={useRecipe(cascade())}>…</ul>
```

Recipes: `enter`, `cascade`, `press`, `swap`, `refuse`. All of them respect reduced motion. `motion.js` is plain JavaScript, so it works without a framework too.

## Change it

Edit the values in `:root` and `.dark` in [`src/routes/layout.css`](src/routes/layout.css). `@theme inline` is only wiring. One `--radius` drives every corner.

## Run the docs

```sh
npm install
npm run dev
```

Press `D` for light or dark.

`npm test` checks WCAG AA contrast in both modes, that CSS and GSAP share the same values, and that every rule catches what it should. The repo follows its own rules, except for the samples that are broken on purpose.

## License

MIT. Made by [Ben Kasum](https://benkasum.info).
