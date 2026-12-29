<script lang="ts">
	import { cascade } from '#lib/motion.js';
	import Construction from './Construction.svelte';
	import Install from './Install.svelte';
</script>

<section id="top">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 pt-14 pb-14 lg:grid-cols-12 lg:gap-6 lg:pt-20">
		<div class="flex flex-col gap-6 lg:col-span-6" {@attach cascade()}>
			<h1 class="text-7xl font-semibold tracking-tighter text-balance xl:text-8xl">Same cut, every time.</h1>
			<p class="text-muted-foreground max-w-lg text-xl text-pretty">
				In a workshop, a jig is a reusable template: it guides the cut, so anyone you hand it to gets the same result. This Jig does that for interfaces. It packs tokens, motion, components and a linter for Svelte, shadcn and GSAP, ready to copy into the next project.
			</p>
		</div>
		<div class="min-w-0 lg:col-span-6"><Install /></div>
	</div>
	<Construction />
</section>
