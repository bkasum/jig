export const REPO = 'https://github.com/bkasum/jig';
const RAW = 'https://raw.githubusercontent.com/bkasum/jig/main';
const ITEM = `${RAW}/registry/all.json`;

export const addCommand = (name: string) => `npx shadcn-svelte@latest add ${RAW}/registry/${name}.json`;

export const prompt = `Set up the Jig design system in this SvelteKit project.

1. Commit or stash my work first. Step 3 replaces the theme values and any shadcn
   components with the same names. Tell me if I have customized any of them.
2. If there is no components.json, run: npx shadcn-svelte@latest init
3. Run: npx shadcn-svelte@latest add -y -o ${ITEM}
   Keep both flags. Without them it waits for a keypress and stops halfway.
   This adds the theme tokens, the GSAP motion file and the components.
   For tokens and motion only, use jig.json instead of all.json.
4. Run: npm install -D eslint github:bkasum/jig
5. In eslint.config.js add:
   import jig from '@bkasum/jig';
   export default jig({ theme: '<path to the global CSS file>' });
   If a config already exists, spread jig(...) into it instead of replacing it.
6. Run: npx eslint . --fix
   Fix what is left by choosing tokens by meaning, not by nearest color.
   Do not disable rules, and ask me before adding a new token.

Use my package manager if it isn't npm. Conventions: ${RAW}/AGENTS.md`;

export const commands = {
	npm: `npx shadcn-svelte@latest add ${ITEM}\nnpm install -D eslint github:bkasum/jig`,
	bun: `bunx shadcn-svelte@latest add ${ITEM}\nbun add -d eslint github:bkasum/jig`,
	pnpm: `pnpm dlx shadcn-svelte@latest add ${ITEM}\npnpm add -D eslint github:bkasum/jig`
};

export const eslintConfig = `import jig from '@bkasum/jig';

export default jig({
  theme: 'src/routes/layout.css'
});`;
