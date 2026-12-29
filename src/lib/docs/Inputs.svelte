<script lang="ts">
	import ArrowUp from '@lucide/svelte/icons/arrow-up';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Checkbox } from '#lib/components/ui/checkbox/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import * as Select from '#lib/components/ui/select/index.js';
	import { Slider } from '#lib/components/ui/slider/index.js';
	import { Switch } from '#lib/components/ui/switch/index.js';
	import Cell from './Cell.svelte';

	const roles = ['Can view', 'Can comment', 'Can edit'];
	let role = $state('Can comment');
	let opacity = $state(64);
	const checks = [
		{ id: 'tokens', label: 'Tokens reviewed', on: true },
		{ id: 'contrast', label: 'Contrast checked', on: true },
		{ id: 'motion', label: 'Reduced motion tested', on: false }
	];
</script>

<Cell name="Button" wide>
	<Button class="px-4"><ArrowUp />Publish</Button>
	<Button variant="secondary" class="px-4">Save draft</Button>
	<Button variant="outline" class="px-4">Preview</Button>
	<Button variant="ghost" class="px-4">Cancel</Button>
	<Button variant="destructive" class="px-4">Delete</Button>
</Cell>
<Cell name="Switch">
	<div class="flex w-full max-w-60 flex-col gap-5">
		<Label class="justify-between" for="snap">Snap to grid <Switch id="snap" checked /></Label>
		<Label class="justify-between" for="rulers">Show rulers <Switch id="rulers" /></Label>
	</div>
</Cell>
<Cell name="Input">
	<div class="flex w-full max-w-60 flex-col gap-2">
		<Label for="email">Work email</Label>
		<Input id="email" type="email" placeholder="you@company.com" />
	</div>
</Cell>
<Cell name="Select">
	<Select.Root type="single" bind:value={role}>
		<Select.Trigger class="w-44" aria-label="Access">{role}</Select.Trigger>
		<Select.Content>
			{#each roles as option (option)}<Select.Item value={option} label={option} />{/each}
		</Select.Content>
	</Select.Root>
</Cell>
<Cell name="Checkbox">
	<div class="flex flex-col gap-4">
		{#each checks as { id, label, on } (id)}<Label for={id}><Checkbox {id} checked={on} />{label}</Label>{/each}
	</div>
</Cell>
<Cell name="Slider">
	<div class="flex w-full max-w-60 flex-col gap-4">
		<div class="flex justify-between text-sm"><span id="opacity">Opacity</span><span class="text-muted-foreground tabular-nums">{opacity}%</span></div>
		<Slider type="single" bind:value={opacity} max={100} aria-labelledby="opacity" />
	</div>
</Cell>
