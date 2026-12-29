import { setMode, mode } from 'mode-watcher';
import { tick } from 'svelte';
import { curves, duration } from '#lib/motion.js';

/** Change theme behind a guide line that crosses the page. */
export async function sweepTheme() {
	const next = mode.current === 'dark' ? 'light' : 'dark';
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (still || !document.startViewTransition) return setMode(next);

	const root = document.documentElement;
	root.classList.add('sweeping');
	const transition = document.startViewTransition(async () => {
		setMode(next);
		await tick();
	});
	await transition.ready;
	const timing = { duration: duration.scenic * 750, easing: `cubic-bezier(${curves.standard})` };
	root.animate(
		{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] },
		{ ...timing, pseudoElement: '::view-transition-new(root)' }
	);
	root.animate(
		{ left: ['0px', `${innerWidth}px`] },
		{ ...timing, fill: 'forwards', pseudoElement: '::view-transition-group(sweep)' }
	);
	await transition.finished;
	root.classList.remove('sweeping');
}
