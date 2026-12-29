<script lang="ts">
	import Moon from '@lucide/svelte/icons/moon';
	import Ruler from '@lucide/svelte/icons/ruler';
	import Sun from '@lucide/svelte/icons/sun';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { REPO } from './site.js';
	import { look } from './state.svelte.js';
	import { sweepTheme } from './sweep.js';

	const links = ['Theme', 'Scale', 'Motion', 'Radius', 'Components', 'Linter'];

	function onkeydown(event: KeyboardEvent) {
		const typing = (event.target as HTMLElement).closest('input, textarea, [contenteditable]');
		if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
		if (event.key === 'g') look.toggleGuides();
		if (event.key === 'd') sweepTheme();
	}
</script>

<svelte:window {onkeydown} />

<header class="bg-background/80 sticky top-0 z-40 backdrop-blur-xl">
	<nav class="mx-auto flex h-16 max-w-7xl items-center gap-1 px-6" aria-label="Main">
		<a href="#top" class="mr-auto flex items-center gap-2.5 font-semibold tracking-tight">
			<svg viewBox="0 0 24 24" class="size-6" fill="none" aria-hidden="true">
				<rect x="5.5" y="5.5" width="13" height="13" rx="4" class="fill-foreground" />
				<path d="M5.5 0v24M18.5 0v24M0 5.5h24M0 18.5h24" class="stroke-guide" />
			</svg>
			Jig
		</a>
		{#each links as link (link)}
			<Button variant="ghost" size="sm" href="#{link.toLowerCase()}" class="text-muted-foreground hidden md:inline-flex">{link}</Button>
		{/each}
		<Tooltip.Root>
			<Tooltip.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="ghost" size="icon" class="aria-pressed:text-guide md:ml-4" aria-pressed={look.guides} aria-label="Show guides" onclick={look.toggleGuides}><Ruler /></Button>
				{/snippet}
			</Tooltip.Trigger>
			<Tooltip.Content>Show guides, or press G</Tooltip.Content>
		</Tooltip.Root>
		<Tooltip.Root>
			<Tooltip.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="ghost" size="icon" aria-label="Switch between light and dark" onclick={sweepTheme}>
						<Sun class="hidden dark:block" /><Moon class="dark:hidden" />
					</Button>
				{/snippet}
			</Tooltip.Trigger>
			<Tooltip.Content>Light or dark, or press D</Tooltip.Content>
		</Tooltip.Root>
		<Button size="sm" href={REPO} class="ml-2 px-3.5">GitHub</Button>
	</nav>
</header>
