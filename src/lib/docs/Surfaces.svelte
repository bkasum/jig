<script lang="ts">
	import { toast } from 'svelte-sonner';
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Menu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import Cell from './Cell.svelte';

	const questions = [
		{ q: 'Can I add my own token?', a: 'Yes. Add it to the light and dark blocks, wire it in @theme inline, and the linter accepts it right away.' },
		{ q: 'What if I need a one-off value?', a: 'Use an eslint-disable comment with a reason. It shows up in review, which is the point.' },
		{ q: 'Do I have to use GSAP?', a: 'No. The same curves and durations are Tailwind classes, like duration-fast and ease-enter.' }
	];
	const tabs = { Design: 'Tokens, type and spacing.', Code: 'Components you own.', Review: 'Rules that run in CI.' };
</script>

<Cell name="Dialog">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}<Button {...props} variant="outline" class="px-4">Publish changes</Button>{/snippet}
		</Dialog.Trigger>
		<Dialog.Content>
			<Dialog.Header>
				<Dialog.Title>Publish 3 token changes?</Dialog.Title>
				<Dialog.Description>Every app on this theme updates the next time it deploys.</Dialog.Description>
			</Dialog.Header>
			<Dialog.Footer>
				<Dialog.Close>{#snippet child({ props })}<Button {...props} variant="ghost" class="px-4">Not yet</Button>{/snippet}</Dialog.Close>
				<Dialog.Close>{#snippet child({ props })}<Button {...props} class="px-4" onclick={() => toast.success('Published')}>Publish</Button>{/snippet}</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
</Cell>
<Cell name="Dropdown Menu">
	<Menu.Root>
		<Menu.Trigger>
			{#snippet child({ props })}<Button {...props} variant="outline" class="px-4">Layer actions</Button>{/snippet}
		</Menu.Trigger>
		<Menu.Content class="w-48">
			<Menu.Item>Duplicate <Menu.Shortcut>⌘D</Menu.Shortcut></Menu.Item>
			<Menu.Item>Rename <Menu.Shortcut>⌘R</Menu.Shortcut></Menu.Item>
			<Menu.Separator />
			<Menu.Item variant="destructive">Delete</Menu.Item>
		</Menu.Content>
	</Menu.Root>
</Cell>
<Cell name="Accordion" wide>
	<Accordion.Root type="single" class="w-full max-w-lg">
		{#each questions as { q, a } (q)}
			<Accordion.Item value={q}><Accordion.Trigger>{q}</Accordion.Trigger><Accordion.Content>{a}</Accordion.Content></Accordion.Item>
		{/each}
	</Accordion.Root>
</Cell>
<Cell name="Tabs">
	<Tabs.Root value="Design" class="items-center gap-4">
		<Tabs.List>{#each Object.keys(tabs) as name (name)}<Tabs.Trigger value={name} class="px-3">{name}</Tabs.Trigger>{/each}</Tabs.List>
		{#each Object.entries(tabs) as [name, text] (name)}<Tabs.Content value={name} class="text-muted-foreground text-sm">{text}</Tabs.Content>{/each}
	</Tabs.Root>
</Cell>
<Cell name="Badge"><Badge>Stable</Badge><Badge variant="secondary">Beta</Badge><Badge variant="outline">Draft</Badge><Badge variant="destructive">Deprecated</Badge></Cell>
<Cell name="Avatar">
	{#each ['AK', 'JM', 'RS'] as name (name)}<Avatar.Root><Avatar.Fallback>{name}</Avatar.Fallback></Avatar.Root>{/each}
</Cell>
<Cell name="Tooltip">
	<Tooltip.Root>
		<Tooltip.Trigger>{#snippet child({ props })}<Button {...props} variant="outline" class="px-4">Hover or focus</Button>{/snippet}</Tooltip.Trigger>
		<Tooltip.Content>Opens for keyboards too</Tooltip.Content>
	</Tooltip.Root>
</Cell>
<Cell name="Sonner"><Button variant="outline" class="px-4" onclick={() => toast.success('Theme copied', { description: 'Paste it into your global CSS file.' })}>Show a toast</Button></Cell>
