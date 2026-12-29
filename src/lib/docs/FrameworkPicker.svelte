<script lang="ts">
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import { look } from './state.svelte.js';
</script>

<Tabs.Root bind:value={look.framework}>
	<Tabs.List aria-label="Framework">
		<Tabs.Trigger value="svelte" class="px-4">Svelte</Tabs.Trigger>
		<Tabs.Trigger value="react" class="px-4">React</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>
