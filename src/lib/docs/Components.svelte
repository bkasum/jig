<script lang="ts">
	import Inputs from './Inputs.svelte';
	import Section from './Section.svelte';
	import Surfaces from './Surfaces.svelte';
</script>

<Section id="components" title="shadcn, on the rails." lead="The components you already know, with every stray value moved onto the scale. They sit in your repo, so you can change them. Press G to see their edges.">
	<ul class="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
		<Inputs />
		<Surfaces />
	</ul>
</Section>
