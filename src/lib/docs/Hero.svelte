<script lang="ts">
	import { cascade } from '#lib/motion.js';
	import Construction from './Construction.svelte';
	import Install from './Install.svelte';
</script>

<section id="top">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 pt-14 pb-14 lg:grid-cols-12 lg:gap-6 lg:pt-20">
		<div class="flex flex-col gap-6 lg:col-span-6" {@attach cascade()}>
			<h1 class="text-7xl font-semibold tracking-tighter text-balance sm:text-8xl">Hold the line.</h1>
			<p class="text-muted-foreground max-w-md text-xl text-pretty">
				Jig is a design system for Svelte, shadcn and GSAP. Color, shape and motion live in one CSS file, and a linter rejects anything that isn't in it.
			</p>
		</div>
		<div class="min-w-0 lg:col-span-6"><Install /></div>
	</div>
	<Construction />
</section>
