<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { duration, move } from '#lib/motion.js';
	import EaseRow from './EaseRow.svelte';
	import Recipes from './Recipes.svelte';
	import Section from './Section.svelte';

	const eases = [
		{ name: 'standard', use: 'Moves that start and end on screen' },
		{ name: 'enter', use: 'Things arriving' },
		{ name: 'exit', use: 'Things leaving' },
		{ name: 'spring', use: 'Answers to a touch' }
	] as const;
	const uses: Record<string, string> = { instant: 'Press', fast: 'Hover, menus', base: 'Dialogs, tabs', slow: 'Panels, reveals', scenic: 'Once per page' };

	const rows: EaseRow[] = $state([]);
	const bars: Record<string, HTMLElement> = $state({});

	const fill = (name: string, seconds: number) => {
		const bar = bars[name];
		bar.style.transform = 'scaleX(0)';
		move(bar, { scaleX: 1, duration: seconds, ease: 'none', overwrite: true });
	};
</script>

<Section id="motion" title="Motion has tokens too." lead="Four curves and five durations, shared by CSS and GSAP. Every recipe turns itself off for people who ask for reduced motion.">
	<div class="flex justify-end pb-4"><Button class="px-4" onclick={() => rows.forEach((row) => row.play())}>Play all four</Button></div>
	<ul class="border-t">
		{#each eases as row, i (row.name)}<EaseRow bind:this={rows[i]} {...row} />{/each}
	</ul>

	<h3 class="mt-20 mb-6 text-2xl font-semibold tracking-tight">Durations</h3>
	<ul class="flex flex-col gap-1">
		{#each Object.entries(duration) as [name, seconds] (name)}
			<li>
				<button type="button" class="group focus-visible:ring-ring/50 grid w-full cursor-pointer grid-cols-12 items-center gap-4 rounded-lg py-2 text-left outline-none focus-visible:ring-3" onclick={() => fill(name, seconds)} onpointerenter={() => fill(name, seconds)}>
					<span class="col-span-4 text-sm lg:col-span-3"><b class="font-semibold">{name}</b> <span class="text-muted-foreground hidden sm:inline">{uses[name]}</span></span>
					<span class="col-span-6 lg:col-span-8">
						<span class="bg-muted block h-8 overflow-hidden rounded-md" style:width="{(seconds / duration.scenic) * 100}%">
							<span bind:this={bars[name]} class="bg-foreground block size-full origin-left"></span>
						</span>
					</span>
					<code class="text-muted-foreground col-span-2 text-right font-mono text-xs lg:col-span-1">{seconds * 1000}ms</code>
				</button>
			</li>
		{/each}
	</ul>

	<h3 class="mt-20 mb-6 text-2xl font-semibold tracking-tight">Recipes</h3>
	<Recipes />
</Section>
