<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import CopyButton from './CopyButton.svelte';
	import { prompt, REPO } from './site.js';
</script>

<footer class="mt-32 border-t lg:mt-44">
	<div class="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-24">
		<h2 class="text-5xl font-semibold tracking-tighter text-balance lg:text-7xl">Hand it to the next person.</h2>
		<div class="flex flex-wrap gap-3">
			<CopyButton text={prompt} label="Copy prompt" size="lg" class="px-5" />
			<Button variant="outline" size="lg" class="px-5" href={REPO}>Read the source</Button>
		</div>
	</div>
	<div class="text-muted-foreground mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 pb-10 text-sm">
		<p>Designed and built by <a class="text-foreground underline-offset-4 hover:underline" href="https://benkasum.info">Ben Kasum</a></p>
		<p>MIT license</p>
	</div>
</footer>
