<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';
	import CopyButton from './CopyButton.svelte';

	let {
		copy,
		copyLabel = 'Copy code',
		copied = { title: 'Code copied', next: 'Paste it into your project.' },
		title,
		header,
		children,
		class: className
	}: {
		copy?: string;
		copyLabel?: string;
		copied?: { title: string; next: string };
		title?: string;
		header?: Snippet;
		children: Snippet;
		class?: string;
	} = $props();
</script>

<figure class={cn('bg-code text-code-foreground border-code-border flex min-w-0 flex-col overflow-hidden rounded-3xl border', className)}>
	<figcaption class="border-code-border flex h-14 shrink-0 items-center gap-3 border-b pr-3 pl-5">
		{#if title}
			<span class="bg-code-muted text-code rounded-xs flex size-5 items-end justify-end p-0.5 text-micro leading-none font-bold" aria-hidden="true">
				{title.split('.').pop()?.replace('svelte', 'sv').toUpperCase()}
			</span>
			<span class="text-code-muted truncate font-mono text-sm">{title}</span>
		{/if}
		{@render header?.()}
		{#if copy}
			<CopyButton text={copy} {...copied} label={copyLabel} iconOnly variant="ghost" class="text-code-muted hover:bg-code-foreground/10 hover:text-code-foreground dark:hover:bg-code-foreground/10 ml-auto" />
		{/if}
	</figcaption>
	{@render children()}
</figure>
