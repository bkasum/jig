<script lang="ts">
	import FrameworkPicker from './FrameworkPicker.svelte';
	import Inputs from './Inputs.svelte';
	import Section from './Section.svelte';
	import Surfaces from './Surfaces.svelte';
</script>

<Section id="components" title="shadcn, on the rails." lead="The components you already know, with every stray value moved onto the scale. They sit in your repo, so you can change them. Every one comes in Svelte and React.">
	<div class="mb-6 flex flex-wrap items-center justify-between gap-4">
		<FrameworkPicker />
		<p class="text-muted-foreground text-sm">Copy buttons give you the command for the one you pick.</p>
	</div>
	<ul class="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
		<Inputs />
		<Surfaces />
	</ul>
</Section>
