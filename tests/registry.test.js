import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { build, serialize } from '../scripts/registry.js';

test('registry files are up to date (npm run registry)', () => {
	for (const [name, item] of Object.entries(build())) {
		expect(readFileSync(`registry/${name}.json`, 'utf8') === serialize(item), name).toBe(true);
	}
});

test('no local import paths leak into the registry', () => {
	expect(JSON.stringify(build())).not.toMatch(/#lib|\$lib/);
});

test('Svelte and React ship the same components', () => {
	const names = Object.keys(build());
	const react = names.filter((name) => name.startsWith('react/')).map((name) => name.slice(6));
	expect(react.sort()).toEqual(names.filter((name) => !name.startsWith('react/')).sort());
});
