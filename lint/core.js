// The rule engine. ESLint and the playground on the docs page both call this file.
import { distance, parseColor } from './color.js';

/**
 * @typedef {'no-raw-color' | 'no-palette-class' | 'no-arbitrary-value' | 'no-raw-motion'} RuleName
 * @typedef {{ rule: RuleName, start: number, end: number, raw: string, message: string, replacement?: string, exact?: boolean }} Finding
 * @typedef {Record<string, string>} Theme
 */

const HEX = '#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\\w-])';
const FUNCTION = '(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\\(\\s*[\\d.][^)]*\\)';
const COLOR = new RegExp(`(?<=^\\s*|[\\[(,:]\\s*|(?:solid|dashed|dotted|px|rem|%)[\\s_]+)(?:${HEX}|${FUNCTION})`, 'g');

const PAINT = 'bg|text|border(?:-[xytrbl])?|ring|outline|fill|stroke|from|via|to|decoration|shadow|accent|caret|divide|placeholder';
const GRAYS = 'slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe';
const HUES = 'red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const START = '(?<![\\w-])';
const PALETTE = new RegExp(`${START}(${PAINT})-(?:(${GRAYS}|${HUES})-(\\d{2,3})|(white|black))(?![\\w-])`, 'g');
const PAINT_ARBITRARY = new RegExp(`${START}(${PAINT})-\\[(${HEX}|${FUNCTION})\\]`, 'g');
const LENGTH = new RegExp(`${START}(-?[a-z][a-z-]*)-\\[(-?\\d*\\.?\\d+)(px|rem)\\]`, 'g');
const DURATION = new RegExp(`${START}duration-(?:(\\d+)|\\[(\\d*\\.?\\d+)(ms|s)\\])(?![\\w-])`, 'g');
const EASE = new RegExp(`${START}ease-(?:(linear|in-out|in|out)|\\[[^\\]]+\\])(?![\\w-])`, 'g');

const SPACING = /^-?(?:[pm][xytrbl]?|gap(?:-[xy])?|space-[xy]|size|w|h|(?:min|max)-[wh]|inset(?:-[xy])?|top|right|bottom|left|translate-[xy])$/;
const RADIUS = { xs: 4, sm: 6, md: 8, lg: 10, xl: 14, '2xl': 18, '3xl': 22, '4xl': 26 };
const TEXT = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48, '6xl': 60, '7xl': 72, '8xl': 96 };
const TIME = { instant: 100, fast: 160, base: 240, slow: 400, scenic: 1200 };
/** @type {Record<string, string>} */
const EASES = { linear: 'standard', in: 'exit', out: 'enter', 'in-out': 'standard' };

/** Which tokens make sense for which utility. */
const ROLES = {
	text: ['foreground', 'muted-foreground', 'primary-foreground', 'destructive', 'guide'],
	line: ['border', 'input', 'ring', 'foreground', 'destructive', 'guide'],
	fill: ['background', 'foreground', 'muted', 'card', 'primary', 'destructive', 'guide']
};
/** @param {string} utility */
const roleOf = (utility) =>
	/^(text|decoration|caret|placeholder)/.test(utility) ? ROLES.text : /^(border|ring|outline|divide)/.test(utility) ? ROLES.line : ROLES.fill;

/** @param {Record<string, number>} scale @param {number} value */
const nearest = (scale, value) =>
	Object.entries(scale).reduce((best, step) => (Math.abs(step[1] - value) < Math.abs(best[1] - value) ? step : best));

/** The closest token by eye, or null when nothing is close. @param {string} value @param {Theme} theme @param {string[]} names */
export function nearestToken(value, theme, names = ROLES.fill) {
	const target = parseColor(value);
	if (!target) return null;
	/** @type {{ name: string, gap: number } | null} */
	let best = null;
	for (const name of names) {
		const color = theme[name] && parseColor(theme[name]);
		const gap = color ? distance(target, color) : Infinity;
		if (gap < 0.16 && gap < (best?.gap ?? Infinity)) best = { name, gap };
	}
	return best;
}

/** @param {string} utility @param {string} hue @param {number} step */
function paletteToken(utility, hue, step) {
	const names = roleOf(utility);
	if (hue === 'white') return names === ROLES.text ? 'primary-foreground' : 'background';
	if (hue === 'black') return 'foreground';
	if (/^(red|rose)$/.test(hue)) return 'destructive';
	if (/^(blue|sky|cyan|indigo)$/.test(hue)) return 'guide';
	if (!GRAYS.split('|').includes(hue)) return null;
	if (names === ROLES.line) return 'border';
	if (names === ROLES.text) return step >= 700 ? 'foreground' : 'muted-foreground';
	return step >= 700 ? 'primary' : 'muted';
}

/** @param {RegExp} pattern @param {string} text @param {(match: RegExpExecArray) => Omit<Finding, 'start' | 'end' | 'raw'> | null} describe @returns {Finding[]} */
const find = (pattern, text, describe) =>
	[...text.matchAll(pattern)].flatMap((match) => {
		const found = describe(/** @type {RegExpExecArray} */ (match));
		return found ? [{ ...found, raw: match[0], start: match.index, end: match.index + match[0].length }] : [];
	});

/** @param {string} raw @param {number} px @param {number} step */
const offScale = (raw, px, step) => (px === step ? `${raw} already has a step on the scale.` : `${raw} is off the scale. Closest step is ${step}px.`);

/** Tailwind classes anywhere in a string. @param {string} text @param {Theme} theme @returns {Finding[]} */
export function scanClasses(text, theme = {}) {
	return [
		...find(PAINT_ARBITRARY, text, ([, utility, color]) => {
			const token = nearestToken(color, theme, roleOf(utility));
			return {
				rule: 'no-raw-color',
				message: token ? `${color} is not a token. Closest is ${token.name}.` : `${color} is not a token, and nothing in the theme is close to it.`,
				replacement: token ? `${utility}-${token.name}` : undefined
			};
		}),
		...find(PALETTE, text, ([raw, utility, hue, step, plain]) => {
			const token = paletteToken(utility, hue ?? plain, Number(step));
			return {
				rule: 'no-palette-class',
				message: `${raw} skips the theme, so it won't change in dark mode.`,
				replacement: token ? `${utility}-${token}` : undefined
			};
		}),
		...find(LENGTH, text, ([raw, utility, amount, unit]) => {
			const px = Number(amount) * (unit === 'rem' ? 16 : 1);
			const scale = utility.startsWith('rounded') ? RADIUS : utility === 'text' ? TEXT : null;
			if (scale) {
				const [name, size] = nearest(scale, px);
				return { rule: 'no-arbitrary-value', message: offScale(raw, px, size), replacement: `${utility}-${name}`, exact: size === px };
			}
			if (!SPACING.test(utility)) return { rule: 'no-arbitrary-value', message: `${raw} is off the scale.` };
			const step = Math.ceil(px / 2 - 0.5) / 2;
			return { rule: 'no-arbitrary-value', message: offScale(raw, px, step * 4), replacement: `${utility}-${step}`, exact: step * 4 === px };
		}),
		...find(DURATION, text, ([raw, plain, amount, unit]) => {
			const ms = plain ? Number(plain) : Number(amount) * (unit === 's' ? 1000 : 1);
			return { rule: 'no-raw-motion', message: `${raw} is not a duration token.`, replacement: `duration-${nearest(TIME, ms)[0]}` };
		}),
		...find(EASE, text, ([raw, name]) => ({
			rule: 'no-raw-motion',
			message: `${raw} is not an ease token.`,
			replacement: `ease-${EASES[name] ?? 'standard'}`
		}))
	];
}

/** Raw colors in a string, outside of class names. @param {string} text @param {Theme} theme @returns {Finding[]} */
export function scanColors(text, theme = {}) {
	return find(COLOR, text, (match) => {
		if (new RegExp(`(${PAINT})-\\[$`).test(text.slice(0, match.index))) return null;
		const token = nearestToken(match[0], theme);
		return {
			rule: 'no-raw-color',
			message: token ? `${match[0]} is not a token. Closest is ${token.name}.` : `${match[0]} is not a token, and nothing in the theme is close to it.`,
			replacement: token ? `var(--${token.name})` : undefined
		};
	});
}

/** One `duration` or `ease` property in a GSAP call. @param {string} key @param {string} source @returns {Omit<Finding, 'start' | 'end' | 'raw'> | null} */
export function checkMotion(key, source) {
	if (key === 'duration' && /^[\d.]+$/.test(source) && Number(source) > 0) {
		return { rule: 'no-raw-motion', message: `${source}s is not a duration token.`, replacement: `duration.${nearest(TIME, Number(source) * 1000)[0]}` };
	}
	if (key !== 'ease' || !/^["'`]/.test(source) || /none|elastic/.test(source)) return null;
	const name = /\.inOut/.test(source) ? 'standard' : /\.in\b/.test(source) ? 'exit' : /back/.test(source) ? 'spring' : 'enter';
	return { rule: 'no-raw-motion', message: `${source} is not an ease token.`, replacement: `ease.${name}` };
}

/** Declarations in a stylesheet or a <style> block. @param {string} text @param {Theme} theme @returns {Finding[]} */
export function scanCss(text, theme = {}) {
	const clean = text.replace(/\/\*[\s\S]*?\*\//g, (comment) => ' '.repeat(comment.length));
	return [...clean.matchAll(/([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g)].flatMap((match) => {
		const [whole, property, value] = match;
		const offset = match.index + whole.length - value.length;
		const found = scanColors(value, theme);
		if (/^(transition|animation)/.test(property)) {
			found.push(
				...find(/(?<![\w-])(\d*\.?\d+)(ms|s)\b/g, value, ([raw, amount, unit]) =>
					Number(amount) === 0
						? null
						: {
								rule: 'no-raw-motion',
								message: `${raw} is not a duration token.`,
								replacement: `var(--motion-${nearest(TIME, Number(amount) * (unit === 's' ? 1000 : 1))[0]})`
							}
				)
			);
		}
		return found.map((f) => ({ ...f, start: f.start + offset, end: f.end + offset }));
	});
}

/** A whole snippet of markup and script, without a parser. For the playground. @param {string} source @param {Theme} theme @returns {Finding[]} */
export function scanSource(source, theme = {}) {
	/** @type {Finding[]} */
	const found = [];
	for (const match of source.matchAll(/(["'`])([^"'`]*)\1/g)) {
		if (/(?:href|src|id)=$/.test(source.slice(0, match.index))) continue;
		const at = match.index + 1;
		for (const f of [...scanClasses(match[2], theme), ...scanColors(match[2], theme)]) found.push({ ...f, start: f.start + at, end: f.end + at });
	}
	for (const match of source.matchAll(/\b(duration|ease):\s*([\d.]+|"[^"]*"|'[^']*')/g)) {
		const problem = checkMotion(match[1], match[2]);
		const end = match.index + match[0].length;
		if (problem) found.push({ ...problem, raw: match[2], start: end - match[2].length, end });
	}
	return found.sort((p, q) => p.start - q.start);
}
