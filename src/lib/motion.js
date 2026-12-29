// Jig motion tokens. Plain JavaScript and GSAP, so this works with or without Svelte.
// tests/tokens.test.js fails if these values drift from the ones in layout.css.
import { gsap } from 'gsap';

/** Seconds, because that is what GSAP takes. */
export const duration = { instant: 0.1, fast: 0.16, base: 0.24, slow: 0.4, scenic: 1.2 };

/** Cubic bezier control points: x1, y1, x2, y2. */
export const curves = {
	standard: [0.2, 0, 0, 1],
	enter: [0.16, 1, 0.3, 1],
	exit: [0.7, 0, 0.84, 0],
	spring: [0.34, 1.56, 0.64, 1]
};

export const distance = { near: 4, base: 12, far: 32 };
export const stagger = { tight: 0.03, base: 0.06 };

/** @param {number[]} points @returns {(progress: number) => number} */
export function bezier([x1, y1, x2, y2]) {
	/** @param {number} a @param {number} b @param {number} t */
	const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
	return (progress) => {
		if (progress <= 0 || progress >= 1) return progress <= 0 ? 0 : 1;
		let low = 0;
		let high = 1;
		for (let i = 0; i < 24; i++) {
			const mid = (low + high) / 2;
			if (at(x1, x2, mid) < progress) low = mid;
			else high = mid;
		}
		return at(y1, y2, (low + high) / 2);
	};
}

/** Ease functions, ready to hand to GSAP as `ease`. */
export const ease = {
	standard: bezier(curves.standard),
	enter: bezier(curves.enter),
	exit: bezier(curves.exit),
	spring: bezier(curves.spring)
};

gsap.defaults({ duration: duration.base, ease: ease.standard });

const still = () =>
	typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * gsap.to, but instant for people who ask for reduced motion.
 * @param {gsap.TweenTarget} target @param {gsap.TweenVars} vars
 */
export const move = (target, vars) =>
	gsap.to(target, still() ? { ...vars, duration: 0, delay: 0, stagger: 0 } : vars);

// Recipes. Each takes an element and returns a cleanup, which is exactly what
// Svelte's {@attach} wants. Outside Svelte, call them yourself.

/** Rise and fade in. @param {{ delay?: number, y?: number }} [options] */
export const enter =
	({ delay = 0, y = distance.base } = {}) =>
	/** @param {Element} node */
	(node) => {
		if (still()) return;
		const tween = gsap.from(node, { y, autoAlpha: 0, delay, duration: duration.slow, ease: ease.enter });
		return () => void tween.revert();
	};

/** Children arrive one after another. @param {{ each?: number }} [options] */
export const cascade =
	({ each = stagger.base } = {}) =>
	/** @param {Element} node */
	(node) => {
		if (still()) return;
		const tween = gsap.from(node.children, {
			y: distance.base,
			autoAlpha: 0,
			stagger: each,
			duration: duration.slow,
			ease: ease.enter
		});
		return () => void tween.revert();
	};

/** Sinks under the pointer, springs back on release. @param {Element} node */
export function press(node) {
	const down = () => move(node, { scale: 0.96, duration: duration.instant, ease: ease.standard, overwrite: true });
	const up = () => move(node, { scale: 1, duration: duration.slow, ease: ease.spring, overwrite: true });
	const events = /** @type {const} */ (['pointerup', 'pointerleave', 'pointercancel']);
	node.addEventListener('pointerdown', down);
	for (const name of events) node.addEventListener(name, up);
	return () => {
		node.removeEventListener('pointerdown', down);
		for (const name of events) node.removeEventListener(name, up);
		gsap.killTweensOf(node);
	};
}

/** Old content leaves upward, `change` runs, new content arrives. @param {Element} node @param {() => void} change */
export function swap(node, change) {
	gsap.killTweensOf(node);
	if (still()) return void change();
	return gsap
		.timeline()
		.to(node, { y: -distance.near, autoAlpha: 0, duration: duration.instant, ease: ease.exit })
		.call(change)
		.fromTo(node, { y: distance.near }, { y: 0, autoAlpha: 1, duration: duration.base, ease: ease.enter });
}

/** A short refusal for invalid input. @param {Element} node */
export const refuse = (node) =>
	still()
		? undefined
		: gsap.fromTo(node, { x: -distance.near }, { x: 0, duration: duration.slow, ease: 'elastic.out(1.4, 0.25)', overwrite: true });
