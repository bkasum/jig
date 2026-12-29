import { ESLint } from 'eslint';
import { expect, test } from 'vitest';
import { scanClasses, scanSource } from '../lint/core.js';
import jig from '../lint/index.js';

const run = async (/** @type {string} */ file) => {
	const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: /** @type {any} */ (jig({ theme: 'src/routes/layout.css' })) });
	const [result] = await eslint.lintFiles(`tests/fixtures/${file}`);
	return result.messages.map((m) => `${m.line} ${m.ruleId?.replace('jig/', '') ?? m.message}`);
};

test('flags every off-system value in a Svelte file and nothing else', async () => {
	expect(await run('bad.svelte')).toEqual([
		'4 no-raw-color',
		'6 no-raw-motion',
		'6 no-raw-motion',
		'10 no-raw-color',
		'10 no-arbitrary-value',
		'10 no-palette-class',
		'11 no-arbitrary-value',
		'11 no-raw-motion',
		'11 no-raw-color',
		'16 no-raw-color',
		'17 no-raw-motion'
	]);
});

test('reads React the same way', async () => {
	expect(await run('bad.tsx')).toEqual(['5 no-arbitrary-value', '5 no-palette-class', '5 no-raw-color', '5 no-raw-motion']);
});

test('checks stylesheets and skips comments', async () => {
	expect(await run('bad.css')).toEqual(['3 no-raw-color']);
});

test('only a pixel-identical swap counts as exact', () => {
	expect(scanClasses('p-[16px]')[0]).toMatchObject({ replacement: 'p-4', exact: true });
	expect(scanClasses('p-[13px]')[0]).toMatchObject({ replacement: 'p-3', exact: false });
	expect(scanClasses('rounded-[10px]')[0]).toMatchObject({ replacement: 'rounded-lg', exact: true });
});

test('leaves tokens, calc and variables alone', () => {
	expect(scanClasses('bg-primary/80 p-4 w-[calc(100%-1rem)] h-[var(--x)] duration-fast ease-enter grid-cols-[1fr_auto]')).toEqual([]);
});

test('the playground scanner agrees on the basics', () => {
	const found = scanSource('<b class="bg-[#fff] p-[13px]"/> gsap.to(a, { duration: 0.3, ease: "power2.out" })');
	expect(found.map((f) => f.rule)).toEqual(['no-raw-color', 'no-arbitrary-value', 'no-raw-motion', 'no-raw-motion']);
});
