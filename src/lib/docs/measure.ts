/** Everything the construction drawing needs, read from the live element. */
export type Geometry = {
	left: number; right: number; top: number; bottom: number;
	innerLeft: number; innerRight: number; radius: number;
	partX: number; partY: number; partR: number;
};
export type Sizes = { height: number; padding: number; radius: number };

export function measure(stage: Element, el: HTMLElement): { geometry: Geometry; sizes: Sizes } {
	const origin = stage.getBoundingClientRect();
	const box = el.getBoundingClientRect();
	const style = getComputedStyle(el);
	const zoom = box.width / el.offsetWidth;
	const px = (value: string) => parseFloat(value) || 0;
	const padding = px(style.paddingLeft) + px(style.borderLeftWidth);
	const radius = Math.min(px(style.borderTopLeftRadius), el.offsetHeight / 2);
	const part = (el.querySelector('svg, [data-slot$="thumb"]') ?? el).getBoundingClientRect();
	const left = box.left - origin.left;
	const top = box.top - origin.top;

	return {
		geometry: {
			left,
			top,
			right: left + box.width,
			bottom: top + box.height,
			innerLeft: left + padding * zoom,
			innerRight: left + box.width - padding * zoom,
			radius: radius * zoom,
			partX: part.left - origin.left + part.width / 2,
			partY: part.top - origin.top + part.height / 2,
			partR: part.width === box.width ? 0 : part.width / 2
		},
		sizes: { height: el.offsetHeight, padding, radius }
	};
}

const RADII = { xs: 0.4, sm: 0.6, md: 0.8, lg: 1, xl: 1.4, '2xl': 1.8, '3xl': 2.2, '4xl': 2.6 };

/** The class name behind a measured corner. */
export function radiusName(px: number, height: number, base: number) {
	if (px === 0) return 'square';
	if (px >= height / 2) return 'rounded-full';
	const match = Object.entries(RADII).find(([, k]) => Math.abs(k * base * 16 - px) < 0.1);
	return match ? `rounded-${match[0]}` : 'rounded';
}
