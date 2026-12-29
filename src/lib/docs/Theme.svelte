<script lang="ts">
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import { mode } from 'mode-watcher';
	import { contrast, parseColor } from '../../../lint/color.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Slider } from '#lib/components/ui/slider/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import CodeLines from './CodeLines.svelte';
	import CodeWindow from './CodeWindow.svelte';
	import Section from './Section.svelte';
	import { css, dark, DEFAULT_RADIUS, light, look } from './state.svelte.js';

	const blocks = [
		{ name: 'Values', open: ':root {', swatches: light },
		{ name: 'Dark', open: '.dark {', swatches: dark },
		{ name: 'Wiring', open: '@theme inline {', swatches: {} }
	];
	const live = $derived(css.replace(/--radius: [\d.]+rem/, `--radius: ${look.radius}rem`));
	const block = (open: string) => live.slice(live.indexOf(open), live.indexOf('\n}', live.indexOf(open)) + 2).replaceAll('\t', '  ');
	const colors = (all: Record<string, string>) => Object.fromEntries(Object.entries(all).filter(([, v]) => v.startsWith('oklch')));

	const pairs = [
		['foreground', 'background'],
		['muted-foreground', 'muted'],
		['card-foreground', 'card'],
		['secondary-foreground', 'secondary'],
		['primary-foreground', 'primary'],
		['guide', 'background'],
		['destructive', 'background'],
		['code-number', 'code']
	];
	const ratio = (text: string, surface: string) => contrast(parseColor(look.theme[text])!, parseColor(look.theme[surface])!).toFixed(1);
	const steps = { xs: 'rounded-tl-xs', sm: 'rounded-tl-sm', md: 'rounded-tl-md', lg: 'rounded-tl-lg', xl: 'rounded-tl-xl', '2xl': 'rounded-tl-2xl', '3xl': 'rounded-tl-3xl', '4xl': 'rounded-tl-4xl' };
</script>

<Section id="theme" title="One file holds every value." lead="This is the real stylesheet, read straight from the repo. It is the only place a raw value is allowed. Change it here and the whole page follows.">
	<div class="grid gap-6 lg:grid-cols-12">
		<Tabs.Root value="Wiring" class="min-w-0 lg:col-span-8">
			<CodeWindow title="src/routes/layout.css" copy={live} copyLabel="Copy the whole theme file">
				<Tabs.List variant="line" class="border-code-border w-full justify-start overflow-x-auto border-b px-3 group-data-horizontal/tabs:h-11">
					{#each blocks as { name } (name)}
						<Tabs.Trigger value={name} class="text-code-muted hover:text-code-foreground data-active:text-code-foreground dark:text-code-muted dark:hover:text-code-foreground dark:data-active:text-code-foreground after:bg-code-foreground flex-none px-2.5">{name}</Tabs.Trigger>
					{/each}
				</Tabs.List>
				{#each blocks as { name, open, swatches } (name)}
					<Tabs.Content value={name} class="m-0 h-116 flex-none [&>pre]:h-full"><CodeLines code={block(open)} swatches={colors(swatches)} /></Tabs.Content>
				{/each}
			</CodeWindow>
		</Tabs.Root>

		<div class="flex flex-col gap-8 lg:col-span-4 lg:pl-6">
			<div>
				<div class="mb-4 flex h-8 items-center justify-between">
					<h3 class="font-medium" id="theme-radius">Radius</h3>
					{#if look.radius !== DEFAULT_RADIUS}
						<Button variant="ghost" size="sm" onclick={() => look.setRadius(DEFAULT_RADIUS)}><RotateCcw />Reset</Button>
					{/if}
				</div>
				<Slider type="single" value={look.radius} onValueChange={look.setRadius} min={0} max={1.25} step={0.0625} aria-labelledby="theme-radius" />
				<p class="text-muted-foreground mt-4 text-sm">One number drives every corner. Nothing else needs to change.</p>
			</div>
			<ul class="flex flex-1 flex-col justify-between gap-2">
				{#each Object.entries(steps) as [step, corner] (step)}
					<li class="flex items-center gap-4 text-sm">
						<span class="border-foreground bg-muted h-11 flex-1 border-t border-l {corner}"></span>
						<code class="text-muted-foreground w-24 font-mono text-xs">rounded-{step}</code>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="mt-20 mb-6 flex flex-wrap items-baseline justify-between gap-2">
		<h3 class="text-2xl font-semibold tracking-tight">Every pair is readable</h3>
		<p class="text-muted-foreground text-sm">Contrast in {mode.current ?? 'light'} mode. Tests fail below 4.5.</p>
	</div>
	<ul class="grid grid-cols-2 overflow-hidden rounded-3xl border lg:grid-cols-4">
		{#each pairs as [text, surface] (text)}
			<li class="flex min-h-40 flex-col lg:aspect-4/3 justify-between p-5 ring-1 ring-border" style:background="var(--{surface})" style:color="var(--{text})">
				<span class="text-5xl font-semibold tracking-tighter tabular-nums">{ratio(text, surface)}</span>
				<span class="text-sm">{text}<br />on {surface}</span>
			</li>
		{/each}
	</ul>
</Section>
