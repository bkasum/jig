<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';
	import CopyButton from './CopyButton.svelte';
	import { addCommand } from './site.js';
	import { look } from './state.svelte.js';

	let { name, wide = false, children }: { name: string; wide?: boolean; children: Snippet } = $props();
	const slug = $derived(name.toLowerCase().replace(' ', '-'));
</script>

<li class={cn('bg-background flex min-h-72 min-w-0 flex-col p-5', wide && 'lg:col-span-2')}>
	<div class="flex items-center justify-between">
		<h3 class="text-sm font-medium">{name}</h3>
		<CopyButton text={addCommand(look.framework, slug)} title="{name} command copied" next="Run it in your project to add the {look.framework === 'react' ? 'React' : 'Svelte'} {name}. The code is yours to edit." label="Copy the command to add {name}" iconOnly variant="ghost" class="text-muted-foreground" />
	</div>
	<div class="flex flex-1 flex-wrap content-center items-center justify-center gap-3 py-4">{@render children()}</div>
</li>
