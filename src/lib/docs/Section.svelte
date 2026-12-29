<script lang="ts">
	import type { Snippet } from 'svelte';

	let { id, title, lead, children }: { id: string; title: string; lead: string; children: Snippet } = $props();
</script>

<section {id} class="mx-auto w-full max-w-7xl px-6 pt-32 lg:pt-44">
	<header class="mb-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
		<h2 class="text-5xl font-semibold tracking-tighter text-balance lg:col-span-7 lg:text-7xl">{title}</h2>
		<p class="text-muted-foreground max-w-prose text-lg text-pretty lg:col-span-5 lg:self-end">{lead}</p>
	</header>
	{@render children()}
</section>
