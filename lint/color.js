// Color parsing and matching. No dependencies, runs in Node and the browser.

/** @typedef {{ l: number, a: number, b: number, alpha: number }} Lab */

/** @param {number} l @param {number} c @param {number} h @param {number} alpha @returns {Lab} */
const fromLch = (l, c, h, alpha) => ({
	l,
	a: c * Math.cos((h * Math.PI) / 180),
	b: c * Math.sin((h * Math.PI) / 180),
	alpha
});

/** @param {number} c */
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** @param {number[]} rgb 0 to 1 @param {number} alpha @returns {Lab} */
function fromRgb(rgb, alpha) {
	const [r, g, b] = rgb.map(linear);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	return {
		l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
		alpha
	};
}

/** @param {number} h @param {number} s @param {number} l */
function hslToRgb(h, s, l) {
	/** @param {number} n */
	const f = (n) => {
		const k = (n + h / 30) % 12;
		return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	return [f(0), f(8), f(4)];
}

/** Hex, rgb(), hsl() or oklch() to OKLab. Null when it isn't one of those. @param {string} value @returns {Lab | null} */
export function parseColor(value) {
	const text = value.trim().toLowerCase();
	if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(text)) {
		let hex = text.slice(1);
		if (hex.length < 5) hex = [...hex].map((c) => c + c).join('');
		const parts = (hex.match(/../g) ?? []).map((pair) => parseInt(pair, 16) / 255);
		return fromRgb(parts.slice(0, 3), parts[3] ?? 1);
	}
	const call = /^(rgb|hsl|oklch)a?\((.+)\)$/.exec(text);
	if (!call) return null;
	const raw = call[2].split(/[\s,/_]+/).filter(Boolean);
	const nums = raw.map((part) => parseFloat(part) / (part.endsWith('%') ? 100 : 1));
	if (nums.length < 3 || nums.some(Number.isNaN)) return null;
	const [x, y, z, alpha = 1] = nums;
	if (call[1] === 'oklch') return fromLch(x, y, z, alpha);
	if (call[1] === 'hsl') return fromRgb(hslToRgb(x, y, z), alpha);
	return fromRgb([x, y, z].map((n, i) => (raw[i].endsWith('%') ? n : n / 255)), alpha);
}

/** Perceptual distance in OKLab. Under 0.02 is hard to see. @param {Lab} p @param {Lab} q */
export const distance = (p, q) =>
	Math.hypot(p.l - q.l, p.a - q.a, p.b - q.b) + Math.abs(p.alpha - q.alpha);

/** @param {Lab} color relative luminance */
function luminance({ l, a, b }) {
	const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
	/** @param {number} n */
	const clip = (n) => Math.min(1, Math.max(0, n));
	const red = clip(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S);
	const green = clip(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S);
	const blue = clip(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S);
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG contrast ratio. @param {Lab} p @param {Lab} q */
export function contrast(p, q) {
	const [dark, light] = [luminance(p), luminance(q)].sort((m, n) => m - n);
	return (light + 0.05) / (dark + 0.05);
}

/** Read the custom properties inside one block of a theme file. @param {string} css @param {string} selector @returns {Record<string, string>} */
export function readBlock(css, selector) {
	const start = css.indexOf(`${selector} {`);
	if (start < 0) return {};
	const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
	return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}
