// ESLint plugin. Each rule walks the strings, styles and GSAP calls in a file
// and reports whatever core.js finds in them.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import babel from '@babel/eslint-parser';
import css from '@eslint/css';
import { readBlock } from './color.js';
import { checkMotion, scanClasses, scanColors, scanCss } from './core.js';

// React projects don't have Svelte, and the parser can't load without it.
const svelteParser = await import('svelte-eslint-parser').catch((error) => {
	if (error.code === 'ERR_MODULE_NOT_FOUND') return null;
	throw error;
});

// Babel reads TypeScript on its own, so any version of TypeScript works, or none.
/** @param {('jsx' | 'typescript')[]} plugins */
const syntax = (...plugins) => ({ requireConfigFile: false, babelOptions: { babelrc: false, configFile: false, parserOpts: { plugins } } });

const GSAP_CALLS = new Set(['to', 'from', 'fromTo', 'timeline', 'defaults', 'quickTo', 'move']);
const NOT_COLORS = new Set(['href', 'src', 'id', 'for', 'querySelector', 'querySelectorAll', 'getElementById', 'closest', 'matches']);

/** @type {Map<string, Record<string, string>>} */
const themes = new Map();
/** @param {any} context */
function themeOf(context) {
	const file = context.settings.jig?.theme;
	if (!file) return {};
	const path = resolve(context.cwd, file);
	const cached = themes.get(path);
	if (cached) return cached;
	const theme = readBlock(readFileSync(path, 'utf8'), ':root');
	themes.set(path, theme);
	return theme;
}

/** The attribute or function a string belongs to. @param {any} node */
function ownerOf(node) {
	for (let up = node.parent, depth = 0; up && depth < 3; up = up.parent, depth++) {
		if (up.type === 'SvelteAttribute') return up.key.name;
		if (up.type === 'JSXAttribute') return up.name.name;
		if (up.type === 'CallExpression') return up.callee.property?.name ?? up.callee.name;
	}
}

/** @param {any} node */
const calleeName = (node) => node.callee.property?.name ?? node.callee.name;

/** @param {import('./core.js').RuleName} name @param {string} description */
const rule = (name, description) => ({
	meta: {
		type: 'problem',
		fixable: 'code',
		hasSuggestions: true,
		docs: { description, url: `https://github.com/bkasum/jig#${name}` },
		schema: []
	},
	/** @param {any} context */
	create(context) {
		const { sourceCode } = context;
		const theme = themeOf(context);
		const isTheme = context.settings.jig?.theme && context.filename === resolve(context.cwd, context.settings.jig.theme);
		if (isTheme) return {};

		/** @param {Omit<import('./core.js').Finding, 'raw'>[]} findings @param {number} offset */
		const report = (findings, offset) => {
			for (const found of findings) {
				if (found.rule !== name) continue;
				const range = [found.start + offset, found.end + offset];
				const { replacement } = found;
				/** @param {any} fixer */
				const fix = (fixer) => fixer.replaceTextRange(range, replacement);
				context.report({
					loc: { start: sourceCode.getLocFromIndex(range[0]), end: sourceCode.getLocFromIndex(range[1]) },
					message: found.message,
					// Only swap automatically when the result is pixel-identical. Everything else is a suggestion.
					fix: replacement && found.exact ? fix : null,
					suggest: replacement && !found.exact ? [{ desc: `Use ${replacement}`, fix }] : []
				});
			}
		};

		/** @param {any} node */
		const checkString = (node) => {
			if (node.type === 'Literal' && typeof node.value !== 'string') return;
			if (NOT_COLORS.has(ownerOf(node))) return;
			const text = sourceCode.text.slice(...node.range);
			report([...scanClasses(text, theme), ...scanColors(text.replace(/^["'`]/, ' '), theme)], node.range[0]);
		};

		return {
			Literal: checkString,
			TemplateElement: checkString,
			SvelteLiteral: checkString,
			/** @param {any} node */
			SvelteStyleElement(node) {
				report(scanCss(sourceCode.text.slice(...node.range), theme), node.range[0]);
			},
			StyleSheet() {
				report(scanCss(sourceCode.text, theme), 0);
			},
			/** @param {any} node */
			'CallExpression > ObjectExpression > Property'(node) {
				if (!GSAP_CALLS.has(calleeName(node.parent.parent))) return;
				const found = checkMotion(node.key.name ?? node.key.value, sourceCode.getText(node.value));
				if (found) report([{ ...found, start: 0, end: node.value.range[1] - node.value.range[0] }], node.value.range[0]);
			}
		};
	}
});

const plugin = {
	meta: { name: '@bkasum/jig', namespace: 'jig' },
	rules: {
		'no-raw-color': rule('no-raw-color', 'Hex, rgb, hsl and oklch values belong in the theme file'),
		'no-palette-class': rule('no-palette-class', 'Use theme colors instead of the Tailwind palette'),
		'no-arbitrary-value': rule('no-arbitrary-value', 'Use a step on the scale instead of a one-off size'),
		'no-raw-motion': rule('no-raw-motion', 'Use duration and ease tokens')
	}
};

const rules = Object.fromEntries(Object.keys(plugin.rules).map((name) => [`jig/${name}`, 'error']));

/**
 * A complete flat config.
 * @param {{ theme?: string, ignores?: string[] }} [options] `theme` is the one CSS file allowed to hold raw values.
 */
export default function jig({ theme, ignores = [] } = {}) {
	const shared = { plugins: { jig: plugin }, settings: { jig: { theme } }, rules };
	return [
		{ ignores: ['**/*.d.ts', '**/build/**', '**/dist/**', '**/.svelte-kit/**', ...ignores] },
		{ ...shared, files: ['**/*.{js,jsx,tsx}'], languageOptions: { parser: babel, parserOptions: syntax('jsx', 'typescript') } },
		{ ...shared, files: ['**/*.ts'], languageOptions: { parser: babel, parserOptions: syntax('typescript') } },
		...(svelteParser ? [{ ...shared, files: ['**/*.svelte'], languageOptions: { parser: svelteParser, parserOptions: { parser: babel, ...syntax('typescript') } } }] : []),
		{ ...shared, files: ['**/*.css'], plugins: { jig: plugin, css }, language: 'css/css', languageOptions: { tolerant: true } }
	];
}

export { plugin };
