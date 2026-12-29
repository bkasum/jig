<script lang="ts">
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Slider } from '#lib/components/ui/slider/index.js';
	import Contrast from './Contrast.svelte';
	import Section from './Section.svelte';
	import { DEFAULT_RADIUS, look } from './state.svelte.js';

	const ZOOM = 3;
	const steps = { xs: 0.4, sm: 0.6, md: 0.8, lg: 1, xl: 1.4, '2xl': 1.8, '3xl': 2.2, '4xl': 2.6 };
	const corners = $derived(Object.entries(steps).map(([name, factor]) => ({ name, px: look.radius * 16 * factor, r: look.radius * 16 * factor * ZOOM })));
</script>

<Section id="radius" title="One number, every corner." lead="Each step is a multiple of a single radius, so nested shapes always look related. Drag it and the whole page changes, including the button at the top.">
	<div class="mb-10 flex h-9 items-center gap-6">
		<span class="w-24 shrink-0 text-4xl font-semibold tracking-tighter sm:w-40">{+(look.radius * 16).toFixed(1)}px</span>
		<Slider type="single" value={look.radius} onValueChange={look.setRadius} min={0} max={1.25} step={0.0625} aria-label="Radius" />
		<Button variant="outline" disabled={look.radius === DEFAULT_RADIUS} onclick={() => look.setRadius(DEFAULT_RADIUS)}><RotateCcw />Reset</Button>
	</div>

	<ul class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
		{#each corners as { name, px, r } (name)}
			<li>
				<svg class="block h-48 w-full overflow-hidden" fill="none" aria-hidden="true">
					<path d="M1 400V{r + 1}A{r} {r} 0 0 1 {r + 1} 1H800V400Z" class="fill-muted stroke-foreground" stroke-width="2" />
					<circle cx={r + 1} cy={r + 1} {r} class="stroke-guide" stroke-dasharray="3 5" />
					<path d="M{r + 1} {r + 1}V1M{r + 1} {r + 1}H1" class="stroke-guide" />
					<circle cx={r + 1} cy={r + 1} r="2.5" class="fill-guide" />
				</svg>
				<p class="mt-3 flex items-baseline justify-between text-sm">
					<span class="font-medium">rounded-{name}</span>
					<span class="text-muted-foreground font-mono text-xs tabular-nums">{+px.toFixed(1)}px</span>
				</p>
			</li>
		{/each}
	</ul>
	<p class="text-muted-foreground mt-6 text-sm">Corners shown at three times their real size.</p>

	<Contrast />
</Section>
