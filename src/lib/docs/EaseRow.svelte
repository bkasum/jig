<script lang="ts">
	import { gsap } from 'gsap';
	import { Button } from '#lib/components/ui/button/index.js';
	import { bezier, curves, duration, ease, move } from '#lib/motion.js';

	let { name, use }: { name: keyof typeof ease; use: string } = $props();
	let track: HTMLElement;
	let ball: HTMLElement;
	let dot: SVGCircleElement;
	let away = false;

	const points = $derived(curves[name]);
	const path = $derived(`M0 100 C${points[0] * 100} ${100 - points[1] * 100} ${points[2] * 100} ${100 - points[3] * 100} 100 0`);

	export function play() {
		const curve = bezier(points);
		const progress = { t: 0 };
		away = !away;
		move(ball, { x: away ? track.clientWidth - ball.offsetWidth : 0, duration: duration.scenic, ease: ease[name], overwrite: true });
		gsap.killTweensOf(dot);
		move(progress, {
			t: 1,
			duration: duration.scenic,
			ease: 'none',
			onUpdate: () => dot.setAttribute('transform', `translate(${progress.t * 100} ${100 - curve(progress.t) * 100})`)
		});
	}
</script>

<li class="grid items-center gap-x-6 gap-y-4 border-b py-6 lg:grid-cols-12">
	<div class="flex items-center gap-6 lg:col-span-5">
		<svg viewBox="-6 -24 112 136" class="h-20 w-16 shrink-0 overflow-visible" fill="none" aria-hidden="true">
			<path d="M0 0H100M0 100H100" class="stroke-border" vector-effect="non-scaling-stroke" />
			<path d={path} class="stroke-foreground" stroke-width="2" vector-effect="non-scaling-stroke" />
			<circle bind:this={dot} r="6" class="fill-guide" transform="translate(0 100)" />
		</svg>
		<div>
			<h3 class="text-xl font-semibold tracking-tight">{name}</h3>
			<p class="text-muted-foreground text-sm">{use}</p>
		</div>
	</div>
	<div class="flex items-center gap-4 lg:col-span-7">
		<div bind:this={track} class="bg-muted h-12 min-w-0 flex-1 rounded-full">
			<div bind:this={ball} class="bg-foreground size-12 rounded-full"></div>
		</div>
		<Button variant="outline" class="px-4" onclick={play} aria-label="Play {name}">Play</Button>
	</div>
</li>
