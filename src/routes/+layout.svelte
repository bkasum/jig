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
	<title>Jig, a reusable design system</title>
	<meta name="description" content="A reusable design system for Svelte, shadcn and GSAP. Hand it to a teammate or an agent and get the same result." />
</svelte:head>

<ModeWatcher />
<Toaster position="bottom-center" />
<div class="sweep-line" aria-hidden="true"></div>
<Tooltip.Provider delayDuration={300}>
	<div class={{ guides: look.guides }}>{@render children()}</div>
</Tooltip.Provider>
