import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { contrast, parseColor, readBlock } from '../lint/color.js';
import { curves, duration } from '../src/lib/motion.js';

const css = readFileSync('src/routes/layout.css', 'utf8');
const motion = readBlock(css, ':root');

test('motion.js and layout.css hold the same values', () => {
	for (const [name, seconds] of Object.entries(duration)) expect(motion[`motion-${name}`]).toBe(`${Math.round(seconds * 1000)}ms`);
	for (const [name, points] of Object.entries(curves)) expect(motion[`curve-${name}`]).toBe(`cubic-bezier(${points.join(', ')})`);
});

const pairs = [
	['foreground', 'background'],
	['muted-foreground', 'background'],
	['muted-foreground', 'muted'],
	['card-foreground', 'card'],
	['muted-foreground', 'card'],
	['popover-foreground', 'popover'],
	['primary-foreground', 'primary'],
	['secondary-foreground', 'secondary'],
	['accent-foreground', 'accent'],
	['destructive', 'background'],
	['guide', 'background']
];

test.each([':root', '.dark'])('text in %s meets WCAG AA', (block) => {
	const theme = readBlock(css, block);
	for (const [text, surface] of pairs) {
		const ratio = contrast(/** @type {any} */ (parseColor(theme[text])), /** @type {any} */ (parseColor(theme[surface])));
		expect(ratio, `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
	}
});

test('light and dark define the same colors', () => {
	const colors = Object.keys(motion).filter((name) => motion[name].startsWith('oklch'));
	expect(Object.keys(readBlock(css, '.dark'))).toEqual(colors);
});
