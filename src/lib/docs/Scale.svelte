<script lang="ts">
	import Section from './Section.svelte';

	const type = [
		{ name: 'text-7xl', use: 'Page titles', class: 'text-5xl sm:text-7xl font-semibold tracking-tighter' },
		{ name: 'text-4xl', use: 'Section titles', class: 'text-4xl font-semibold tracking-tight' },
		{ name: 'text-xl', use: 'Introductions', class: 'text-xl' },
		{ name: 'text-base', use: 'Reading', class: 'text-base' },
		{ name: 'text-sm', use: 'Controls and labels', class: 'text-sm font-medium' },
		{ name: 'font-mono', use: 'Code and measurements', class: 'font-mono text-sm' }
	];
	const spacing = [1, 2, 3, 4, 6, 8, 12, 16, 24];
</script>

<Section id="scale" title="Six styles, nine spaces." lead="Mona Sans for everything people read, Geist Mono for everything they paste. Spacing moves in steps of four pixels.">
	<ul class="border-t">
		{#each type as row (row.name)}
			<li class="grid items-baseline gap-2 border-b py-5 lg:grid-cols-12">
				<code class="text-muted-foreground font-mono text-xs lg:col-span-3">{row.name}</code>
				<p class="{row.class} lg:col-span-9">{row.use}</p>
			</li>
		{/each}
	</ul>
	<ul class="mt-16 flex items-end justify-between gap-2 overflow-x-auto p-1">
		{#each spacing as step (step)}
			<li class="flex flex-col items-center gap-3">
				<span class="bg-guide/20 ring-guide block ring-1" style:width="calc(var(--spacing) * {step})" style:height="calc(var(--spacing) * {step})"></span>
				<code class="font-mono text-xs">{step} <span class="text-muted-foreground hidden sm:inline">{step * 4}px</span></code>
			</li>
		{/each}
	</ul>
</Section>
