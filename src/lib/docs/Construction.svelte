<script lang="ts">
	import ArrowUp from '@lucide/svelte/icons/arrow-up';
	import { onMount, tick, untrack } from 'svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Slider } from '#lib/components/ui/slider/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import { duration, ease, enter, move } from '#lib/motion.js';
	import { measure, radiusName, type Geometry, type Sizes } from './measure.js';
	import { look } from './state.svelte.js';

	const specimens = ['Button', 'Input', 'Switch', 'Badge'];
	let current = $state('Button');
	let stage: HTMLElement;
	let holder: HTMLElement;
	let width = $state(0);
	let zoom = $state(1);
	let spot = $state({ x: 0, y: 0 });
	let drawn = $state({ amount: 0 });
	let g = $state<Geometry>({ left: 0, right: 0, top: 0, bottom: 0, innerLeft: 0, innerRight: 0, radius: 0, partX: 0, partY: 0, partR: 0 });
	let sizes = $state<Sizes>({ height: 0, padding: 0, radius: 0 });

	const across = $derived([g.top, g.bottom]);
	const down = $derived([g.left, g.right]);
	const inset = $derived([g.innerLeft, g.innerRight]);
	const corners = $derived([
		[g.left + g.radius, g.top + g.radius],
		[g.right - g.radius, g.top + g.radius],
		[g.left + g.radius, g.bottom - g.radius],
		[g.right - g.radius, g.bottom - g.radius]
	]);

	async function trace(animate: boolean) {
		const el = holder?.firstElementChild as HTMLElement | null;
		if (!el) return;
		// Browsers snap to whole pixels before scaling, so start from whole pixels.
		el.style.width = '';
		el.style.width = `${Math.ceil(el.getBoundingClientRect().width / zoom)}px`;
		spot = { x: Math.round((stage.clientWidth - el.offsetWidth) / 2), y: Math.round((stage.clientHeight - el.offsetHeight) / 2) };
		zoom = Math.min((stage.clientWidth * 0.62) / el.offsetWidth, (stage.clientHeight * 0.46) / el.offsetHeight);
		await tick();
		const next = measure(stage, el);
		sizes = next.sizes;
		move(g, { ...next.geometry, duration: animate ? duration.slow : 0, ease: ease.standard, overwrite: true });
	}

	function show(name: string) {
		current = name;
		tick().then(() => trace(true));
	}

	$effect(() => {
		void look.radius;
		if (drawn.amount) untrack(() => trace(false));
	});

	onMount(() => {
		document.fonts.ready.then(async () => {
			await trace(false);
			move(drawn, { amount: 1, duration: duration.scenic, ease: ease.enter });
		});
		const observer = new ResizeObserver(() => trace(false));
		observer.observe(stage);
		observer.observe(holder);
		return () => observer.disconnect();
	});
</script>

{#snippet label(x: number, y: number, name: string, px: number, place: string)}
	<p class="bg-background text-guide absolute top-0 left-0 px-1.5 font-mono text-xs whitespace-nowrap" style:transform="translate({x}px, {y}px) {place}" style:opacity={drawn.amount}>
		{name} <span class="text-muted-foreground">{+px.toFixed(1)}px</span>
	</p>
{/snippet}

<div class="border-y">
	<div bind:this={stage} bind:clientWidth={width} class="relative h-96 overflow-hidden lg:h-112" data-stage>
		<div class="absolute inset-0">
			<div bind:this={holder} class="absolute w-max" style:left="{spot.x}px" style:top="{spot.y}px" style:transform="scale({zoom})">
				{#key current}
					{#if current === 'Button'}<Button {@attach enter({ y: 0 })} class="border-0 px-4"><ArrowUp />Publish</Button>
					{:else if current === 'Input'}<Input {@attach enter({ y: 0 })} class="w-44" value="hello@studio.com" aria-label="Example input" />
					{:else if current === 'Switch'}<Switch {@attach enter({ y: 0 })} checked aria-label="Example switch" />
					{:else}<Badge {@attach enter({ y: 0 })} class="border-0">In review</Badge>{/if}
				{/key}
			</div>
		</div>
		<svg class="stroke-guide pointer-events-none absolute inset-0 size-full" fill="none" aria-hidden="true">
			{#each across as y, i (i)}<line x1="0" x2={width * drawn.amount} y1={y} y2={y} />{/each}
			{#each down as x, i (i)}<line y1="0" y2="{drawn.amount * 100}%" x1={x} x2={x} />{/each}
			{#each inset as x, i (i)}<line y1="0" y2="{drawn.amount * 100}%" x1={x} x2={x} stroke-dasharray="3 5" opacity="0.7" />{/each}
			{#each corners as [cx, cy], i (i)}<circle {cx} {cy} r={g.radius * drawn.amount} />{/each}
			<circle cx={g.partX} cy={g.partY} r={g.partR * Math.SQRT2 * drawn.amount} stroke-dasharray="3 5" />
		</svg>
		{@render label(g.innerLeft, 20, `padding ${+(sizes.padding / 4).toFixed(2)}`, sizes.padding, 'translateX(-50%)')}
		{@render label(16, width < 640 ? g.bottom + 16 : (g.top + g.bottom) / 2, `height ${+(sizes.height / 4).toFixed(2)}`, sizes.height, 'translateY(-50%)')}
		{@render label(g.right, g.bottom + 36, radiusName(sizes.radius, sizes.height, look.radius), sizes.radius, 'translateX(-50%)')}
	</div>
</div>
<div class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-4 px-6 pt-5">
	<Tabs.Root value={current} onValueChange={show}>
		<Tabs.List>
			{#each specimens as name (name)}<Tabs.Trigger value={name} class="px-3">{name}</Tabs.Trigger>{/each}
		</Tabs.List>
	</Tabs.Root>
	<div class="flex w-72 items-center gap-4 text-sm">
		<span id="radius-label">Radius</span>
		<Slider type="single" value={look.radius} onValueChange={look.setRadius} min={0} max={1.25} step={0.0625} aria-labelledby="radius-label" />
		<span class="text-muted-foreground w-20 text-right font-mono text-xs tabular-nums">{look.radius}rem</span>
	</div>
	<p class="text-muted-foreground text-sm lg:ml-auto">Measured from the live component, not drawn by hand.</p>
</div>
