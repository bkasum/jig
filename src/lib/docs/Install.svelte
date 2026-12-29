<script lang="ts">
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import CodeWindow from './CodeWindow.svelte';
	import CopyButton from './CopyButton.svelte';
	import { commands, prompt } from './site.js';

	const options = { prompt, ...commands };
	type Option = keyof typeof options;
	const labels: Record<Option, string> = { prompt: 'Agent prompt', npm: 'npm', bun: 'bun', pnpm: 'pnpm' };
	let current = $state<Option>('prompt');
</script>

<Tabs.Root bind:value={current}>
	<CodeWindow>
		{#snippet header()}
			<Tabs.List variant="line" class="-ml-2 min-w-0 self-stretch py-0 group-data-horizontal/tabs:h-auto shrink justify-start overflow-x-auto [scrollbar-width:none]">
				{#each Object.entries(labels) as [value, label] (value)}
					<Tabs.Trigger {value} class="text-code-muted hover:text-code-foreground data-active:text-code-foreground dark:text-code-muted dark:hover:text-code-foreground dark:data-active:text-code-foreground after:bg-code-foreground h-full flex-none border-0 px-2.5 after:bottom-0!">{label}</Tabs.Trigger>
				{/each}
			</Tabs.List>
			<CopyButton text={options[current]} label="Copy" size="sm" class="bg-code-foreground text-code hover:bg-code-foreground/85 ml-auto shrink-0 px-3" />
		{/snippet}
		{#each Object.entries(options) as [value, text] (value)}
			<Tabs.Content {value} class="m-0">
				<pre class="text-code-muted h-64 overflow-auto p-5 font-mono text-xs leading-5 whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</pre>
			</Tabs.Content>
		{/each}
	</CodeWindow>
</Tabs.Root>
