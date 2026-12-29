<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import { toast } from 'svelte-sonner';
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import { swap } from '#lib/motion.js';

	let {
		text,
		title,
		next,
		label = 'Copy',
		iconOnly = false,
		...rest
	}: {
		text: string;
		/** Toast heading: what was copied. */
		title: string;
		/** Toast body: what to do with it. */
		next: string;
		label?: string;
		iconOnly?: boolean;
	} & ButtonProps = $props();

	let copied = $state(false);
	let face: HTMLElement;
	let timer: ReturnType<typeof setTimeout>;

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			toast.error("Couldn't copy", { description: 'Your browser blocked the clipboard. Select the text and copy it by hand.' });
			return;
		}
		toast.success(title, { description: next });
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
</Button>
