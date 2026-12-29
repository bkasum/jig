export const REPO = 'https://github.com/bkasum/jig';
const RAW = 'https://raw.githubusercontent.com/bkasum/jig/main';

export type Framework = 'svelte' | 'react';

const kinds = {
	svelte: { app: 'SvelteKit', cli: 'shadcn-svelte@latest', path: 'registry', extra: '', theme: 'src/routes/layout.css' },
	react: { app: 'React', cli: 'shadcn@latest', path: 'registry/react', extra: ' and useRecipe hook', theme: 'src/index.css' }
};

const url = (kind: Framework, name: string) => `${RAW}/${kinds[kind].path}/${name}.json`;

export const addCommand = (kind: Framework, name: string) => `npx ${kinds[kind].cli} add ${url(kind, name)}`;

const prompt = (kind: Framework) => `Set up the Jig design system in this ${kinds[kind].app} project.

1. Commit or stash my work first. Step 3 replaces the theme values and any shadcn
   components with the same names. Tell me if I have customized any of them.
2. If there is no components.json, run: npx ${kinds[kind].cli} init
3. Run: npx ${kinds[kind].cli} add -y -o ${url(kind, 'all')}
   Keep both flags. Without them it waits for a keypress and stops halfway.
   This adds the theme tokens, the GSAP motion file${kinds[kind].extra} and the components.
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

export const install = (kind: Framework) => {
	const add = `${kinds[kind].cli} add ${url(kind, 'all')}`;
	return {
		prompt: prompt(kind),
		npm: `npx ${add}\nnpm install -D eslint github:bkasum/jig`,
		bun: `bunx ${add}\nbun add -d eslint github:bkasum/jig`,
		pnpm: `pnpm dlx ${add}\npnpm add -D eslint github:bkasum/jig`
	};
};

export const eslintConfig = (kind: Framework) => `import jig from '@bkasum/jig';

export default jig({
  theme: '${kinds[kind].theme}'
});`;
