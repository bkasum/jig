<script lang="ts">
	import './layout.css';
	import '#lib/docs/docs.css';
	import { ModeWatcher } from 'mode-watcher';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { look } from '#lib/docs/state.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>Jig, a design system that holds the line</title>
	<meta name="description" content="A design system for Svelte, shadcn and GSAP with a linter that rejects anything off the system." />
</svelte:head>

<ModeWatcher />
<Toaster position="bottom-center" />
<div class="sweep-line" aria-hidden="true"></div>
<Tooltip.Provider delayDuration={300}>
	<div class={{ guides: look.guides }}>{@render children()}</div>
</Tooltip.Provider>
