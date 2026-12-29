// Turns the theme, motion.js and the components into shadcn registry files:
// registry/*.json for Svelte, registry/react/*.json for React.
// Run with `npm run registry`. A test fails if the output is stale.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readBlock } from '../lint/color.js';

const BASE = 'https://raw.githubusercontent.com/bkasum/jig/main/registry';
const SVELTE = {
	schema: 'https://shadcn-svelte.com/schema/registry-item.json',
	ui: 'src/lib/components/ui',
	url: BASE,
	packages: ['bits-ui', 'tailwind-variants', '@lucide/svelte', 'mode-watcher', 'svelte-sonner']
};
const REACT = {
	schema: 'https://ui.shadcn.com/schema/registry-item.json',
	ui: 'react/ui',
	url: `${BASE}/react`,
	packages: ['radix-ui', 'class-variance-authority', 'cn', 'lucide-react', 'next-themes', 'sonner']
};

const read = (/** @type {string} */ path) => readFileSync(path, 'utf8');
const { devDependencies: versions } = JSON.parse(read('package.json'));
const pin = (/** @type {string} */ name) => `${name}@${versions[name]}`;
const uses = (/** @type {string} */ code) => (/** @type {string} */ name) => new RegExp(`from ["']${name}["'/]`).test(code);
const svelteNames = readdirSync(SVELTE.ui).sort();
const reactNames = readdirSync(REACT.ui).sort().map((file) => file.replace('.tsx', ''));

function theme() {
	const css = read('src/routes/layout.css');
	const root = readBlock(css, ':root');
	const isMotion = (/** @type {string} */ name) => /^(motion|curve)-/.test(name);
	const pick = (/** @type {Record<string, string>} */ vars, /** @type {(name: string) => boolean} */ keep) =>
		Object.fromEntries(Object.entries(vars).filter(([name]) => keep(name)));
	const motion = Object.entries(pick(root, isMotion)).map(([name, value]) => [`--${name}`, value]);
	return {
		name: 'jig',
		type: 'registry:style',
		title: 'Jig',
		description: 'Theme tokens and GSAP motion tokens.',
		dependencies: [pin('gsap')],
		cssVars: {
			theme: pick(readBlock(css, '@theme inline'), (name) => !/^font|^text-micro/.test(name)),
			light: pick(root, (name) => !isMotion(name)),
			dark: readBlock(css, '.dark')
		},
		css: { ':root': Object.fromEntries(motion) }
	};
}

/** @param {typeof SVELTE} kind @param {string[]} names */
const bundle = (kind, names) => ({
	$schema: kind.schema,
	name: 'all',
	type: 'registry:style',
	description: 'Jig and every component.',
	registryDependencies: ['jig', ...names].map((name) => `${kind.url}/${name}.json`)
});

/** @param {string} name */
function svelteComponent(name) {
	const files = readdirSync(`${SVELTE.ui}/${name}`)
		.sort()
		.map((file) => ({
			type: 'registry:file',
			target: `${name}/${file}`,
			content: read(`${SVELTE.ui}/${name}/${file}`).replaceAll('#lib/components/ui/', '$UI$/').replaceAll('#lib/utils.js', '$UTILS$.js')
		}));
	const code = files.map((file) => file.content).join('\n');
	const siblings = new Set([...code.matchAll(/\$UI\$\/([\w-]+)\//g)].map((match) => match[1]));
	siblings.delete(name);
	return {
		$schema: SVELTE.schema,
		name,
		type: 'registry:ui',
		devDependencies: SVELTE.packages.filter(uses(code)).map(pin),
		registryDependencies: [...siblings].map((other) => `${SVELTE.url}/${other}.json`),
		files
	};
}

/** @param {string} name */
function reactComponent(name) {
	const content = read(`${REACT.ui}/${name}.tsx`);
	const siblings = [...content.matchAll(/@\/components\/ui\/([\w-]+)/g)].map((match) => match[1]);
	return {
		$schema: REACT.schema,
		name,
		type: 'registry:ui',
		dependencies: REACT.packages.filter(uses(content)).map(pin),
		registryDependencies: siblings.map((other) => `${REACT.url}/${other}.json`),
		files: [{ path: `ui/${name}.tsx`, type: 'registry:ui', content }]
	};
}

/** @returns {Record<string, object>} */
export function build() {
	const motion = read('src/lib/motion.js');
	return {
		jig: { $schema: SVELTE.schema, ...theme(), files: [{ type: 'registry:lib', target: 'motion.js', content: motion }] },
		all: bundle(SVELTE, svelteNames),
		...Object.fromEntries(svelteNames.map((name) => [name, svelteComponent(name)])),
		'react/jig': {
			$schema: REACT.schema,
			...theme(),
			files: [
				{ path: 'lib/motion.js', type: 'registry:lib', content: motion },
				{ path: 'lib/motion.d.ts', type: 'registry:lib', content: read('react/lib/motion.d.ts') },
				{ path: 'hooks/use-recipe.ts', type: 'registry:hook', content: read('react/hooks/use-recipe.ts') }
			]
		},
		'react/all': bundle(REACT, reactNames),
		...Object.fromEntries(reactNames.map((name) => [`react/${name}`, reactComponent(name)]))
	};
}

export const serialize = (/** @type {object} */ item) => JSON.stringify(item, null, '\t') + '\n';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	mkdirSync('registry/react', { recursive: true });
	for (const [name, item] of Object.entries(build())) writeFileSync(`registry/${name}.json`, serialize(item));
}
