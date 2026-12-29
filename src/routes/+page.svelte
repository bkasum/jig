<script lang="ts">
	import Components from '#lib/docs/Components.svelte';
	import Footer from '#lib/docs/Footer.svelte';
	import Hero from '#lib/docs/Hero.svelte';
	import Linter from '#lib/docs/Linter.svelte';
	import Motion from '#lib/docs/Motion.svelte';
	import Nav from '#lib/docs/Nav.svelte';
	import Radius from '#lib/docs/Radius.svelte';
	import Scale from '#lib/docs/Scale.svelte';
	import Theme from '#lib/docs/Theme.svelte';
</script>

<Nav />
<main>
	<Hero />
	<Theme />
	<Scale />
	<Motion />
	<Radius />
	<Components />
	<Linter />
</main>
<Footer />
