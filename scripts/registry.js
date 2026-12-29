// Turns the theme, motion.js and the components into shadcn registry files.
// Run with `npm run registry`. A test fails if the output is stale.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readBlock } from '../lint/color.js';

const BASE = 'https://raw.githubusercontent.com/bkasum/jig/main/registry';
const SCHEMA = 'https://shadcn-svelte.com/schema/registry-item.json';
const UI = 'src/lib/components/ui';
const PACKAGES = ['bits-ui', 'tailwind-variants', '@lucide/svelte', 'mode-watcher', 'svelte-sonner'];

const { devDependencies: versions } = JSON.parse(readFileSync('package.json', 'utf8'));
const pin = (/** @type {string} */ name) => `${name}@${versions[name]}`;

function base() {
	const css = readFileSync('src/routes/layout.css', 'utf8');
	const root = readBlock(css, ':root');
	const isMotion = (/** @type {string} */ name) => /^(motion|curve)-/.test(name);
	const pick = (/** @type {Record<string, string>} */ vars, /** @type {(name: string) => boolean} */ keep) =>
		Object.fromEntries(Object.entries(vars).filter(([name]) => keep(name)));
	const motion = Object.entries(pick(root, isMotion)).map(([name, value]) => [`--${name}`, value]);
	return {
		$schema: SCHEMA,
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
		css: { ':root': Object.fromEntries(motion) },
		files: [{ type: 'registry:lib', target: 'motion.js', content: readFileSync('src/lib/motion.js', 'utf8') }]
	};
}

/** @param {string} name */
function component(name) {
	const files = readdirSync(`${UI}/${name}`)
		.sort()
		.map((file) => ({
			type: 'registry:file',
			target: `${name}/${file}`,
			content: readFileSync(`${UI}/${name}/${file}`, 'utf8')
				.replaceAll('#lib/components/ui/', '$UI$/')
				.replaceAll('#lib/utils.js', '$UTILS$.js')
		}));
	const code = files.map((file) => file.content).join('\n');
	const siblings = new Set([...code.matchAll(/\$UI\$\/([\w-]+)\//g)].map((match) => match[1]));
	siblings.delete(name);
	return {
		$schema: SCHEMA,
		name,
		type: 'registry:ui',
		devDependencies: PACKAGES.filter((p) => new RegExp(`from ["']${p}`).test(code)).map(pin),
		registryDependencies: [...siblings].map((other) => `${BASE}/${other}.json`),
		files
	};
}

/** @returns {Record<string, object>} */
export function build() {
	const names = readdirSync(UI).sort();
	const all = {
		$schema: SCHEMA,
		name: 'all',
		type: 'registry:style',
		description: 'Jig and every component.',
		registryDependencies: ['jig', ...names].map((name) => `${BASE}/${name}.json`)
	};
	return { jig: base(), all, ...Object.fromEntries(names.map((name) => [name, component(name)])) };
}

export const serialize = (/** @type {object} */ item) => JSON.stringify(item, null, '\t') + '\n';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	mkdirSync('registry', { recursive: true });
	for (const [name, item] of Object.entries(build())) writeFileSync(`registry/${name}.json`, serialize(item));
}
