<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import { swap } from '#lib/motion.js';

	let {
		text,
		label = 'Copy',
		iconOnly = false,
		...rest
	}: { text: string; label?: string; iconOnly?: boolean } & ButtonProps = $props();

	let copied = $state(false);
	let face: HTMLElement;
	let timer: ReturnType<typeof setTimeout>;

	async function copy() {
		await navigator.clipboard.writeText(text);
		clearTimeout(timer);
		if (!copied) swap(face, () => (copied = true));
		timer = setTimeout(() => swap(face, () => (copied = false)), 1800);
	}
</script>

<Button {...rest} size={iconOnly ? 'icon-sm' : rest.size} aria-label={iconOnly ? label : undefined} onclick={copy}>
	<span bind:this={face} class="inline-flex items-center gap-2">
		{#if copied}<Check />{:else}<Copy />{/if}
		{#if !iconOnly}{copied ? 'Copied' : label}{/if}
	</span>
	<span class="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
</Button>
