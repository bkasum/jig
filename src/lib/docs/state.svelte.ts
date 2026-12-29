import css from '../../routes/layout.css?raw';
import { mode } from 'mode-watcher';
import { readBlock } from '../../../lint/color.js';

export { css };
export const light = readBlock(css, ':root');
export const dark = readBlock(css, '.dark');
export const DEFAULT_RADIUS = parseFloat(light.radius);

class Look {
	radius = $state(DEFAULT_RADIUS);
	guides = $state(false);
	theme = $derived(mode.current === 'dark' ? dark : light);

	setRadius = (value: number) => {
		this.radius = value;
		document.documentElement.style.setProperty('--radius', `${value}rem`);
	};

	toggleGuides = () => {
		this.guides = !this.guides;
	};
}

export const look = new Look();
