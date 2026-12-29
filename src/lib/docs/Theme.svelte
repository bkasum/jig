<script lang="ts">
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import CodeLines from './CodeLines.svelte';
	import CodeWindow from './CodeWindow.svelte';
	import Section from './Section.svelte';
	import { css, dark, light, look } from './state.svelte.js';

	const blocks = [
		{ name: 'Values', open: ':root {', swatches: light },
		{ name: 'Dark', open: '.dark {', swatches: dark },
		{ name: 'Wiring', open: '@theme inline {', swatches: {} }
	];
	const live = $derived(css.replace(/--radius: [\d.]+rem/, `--radius: ${look.radius}rem`));
	// Leave out this page's fonts, and point at the right shadcn package.
	const portable = $derived(
		live.replace(/@import '@fontsource[^\n]+\n/g, '').replace('shadcn-svelte/', look.framework === 'react' ? 'shadcn/' : 'shadcn-svelte/')
	);
	const block = (open: string) => live.slice(live.indexOf(open), live.indexOf('\n}', live.indexOf(open)) + 2).replaceAll('\t', '  ');
	const colors = (all: Record<string, string>) => Object.fromEntries(Object.entries(all).filter(([, v]) => v.startsWith('oklch')));
</script>

<Section id="theme" title="One file holds every value." lead="This is the real stylesheet, read straight from the repo. It is the only place a raw value is allowed. Change it here and the whole page follows.">
	<Tabs.Root value="Values" class="min-w-0">
		<CodeWindow title="src/routes/layout.css" copy={portable} copyLabel="Copy the whole theme file" copied={{ title: 'Theme file copied', next: 'Paste it into your global CSS file. Change a value in :root and everything follows.' }}>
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
</Section>
