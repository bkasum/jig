<script lang="ts">
	import { mode } from 'mode-watcher';
	import { contrast, parseColor } from '../../../lint/color.js';
	import { look } from './state.svelte.js';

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
</script>

<div class="mt-20 mb-6 flex flex-wrap items-baseline justify-between gap-2">
	<h3 class="text-2xl font-semibold tracking-tight">Every pair is readable</h3>
	<p class="text-muted-foreground text-sm">Contrast in {mode.current ?? 'light'} mode. Tests fail below 4.5.</p>
</div>
<ul class="grid grid-cols-2 overflow-hidden rounded-3xl border lg:grid-cols-4">
	{#each pairs as [text, surface] (text)}
		<li class="ring-border flex min-h-40 flex-col justify-between p-5 ring-1 lg:aspect-4/3" style:background="var(--{surface})" style:color="var(--{text})">
			<span class="text-5xl font-semibold tracking-tighter">{ratio(text, surface)}</span>
			<span class="text-sm">{text}<br />on {surface}</span>
		</li>
	{/each}
</ul>
