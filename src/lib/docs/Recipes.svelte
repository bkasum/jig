<script lang="ts">
	import { tick } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { cascade, enter, press, refuse, swap } from '#lib/motion.js';
	import CopyButton from './CopyButton.svelte';
	import { look } from './state.svelte.js';

	let run = $state({ enter: 0, cascade: 0 });
	let count = $state(8);
	let number = $state<HTMLElement>()!;
	let field = $state<HTMLElement>()!;

	const recipes = [
		{ name: 'enter', use: 'One thing arrives', code: '<div {@attach enter()}>', react: '<div ref={useRecipe(enter())}>' },
		{ name: 'cascade', use: 'A group arrives in order', code: '<ul {@attach cascade()}>', react: '<ul ref={useRecipe(cascade())}>' },
		{ name: 'press', use: 'Answers a finger or cursor', code: '<div {@attach press}>', react: '<div ref={useRecipe(press)}>' },
		{ name: 'swap', use: 'Replaces a value in place', code: 'swap(node, () => count++)', react: 'swap(node, () => setCount((n) => n + 1))' },
		{ name: 'refuse', use: 'Says no without a message', code: 'refuse(input)', react: 'refuse(input)' }
	] as const;

	const replay = async (name: 'enter' | 'cascade') => {
		await tick();
		run[name]++;
	};
</script>

{#snippet demo(name: (typeof recipes)[number]['name'])}
	{#if name === 'enter'}
		{#key run.enter}<div class="bg-foreground size-20 rounded-2xl" {@attach enter()}></div>{/key}
	{:else if name === 'cascade'}
		{#key run.cascade}
			<div class="flex w-36 flex-col gap-2" {@attach cascade()}>
				{#each [1, 2, 3, 4] as row (row)}<span class="bg-foreground h-4 rounded-sm"></span>{/each}
			</div>
		{/key}
	{:else if name === 'press'}
		<div class="bg-foreground text-background grid h-20 w-36 cursor-pointer place-items-center rounded-2xl font-medium select-none" {@attach press}>Press me</div>
	{:else if name === 'swap'}
		<span bind:this={number} class="text-7xl font-semibold tracking-tighter">{count}</span>
	{:else}
		<div bind:this={field} class="w-44"><Input aria-invalid="true" value="not-an-email" aria-label="Invalid email" /></div>
	{/if}
{/snippet}

<ul class="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-5">
	{#each recipes as { name, use, code, react } (name)}
		<li class="bg-background flex flex-col p-5">
			<div class="grid h-44 place-items-center">{@render demo(name)}</div>
			<h4 class="font-semibold">{name}</h4>
			<p class="text-muted-foreground mb-4 text-sm">{use}</p>
			<div class="mt-auto flex items-center justify-between">
				{#if name === 'enter' || name === 'cascade'}
					<Button variant="outline" size="sm" onclick={() => replay(name)}>Replay</Button>
				{:else if name === 'swap'}
					<Button variant="outline" size="sm" onclick={() => swap(number, () => count++)}>Add one</Button>
				{:else if name === 'refuse'}
					<Button variant="outline" size="sm" onclick={() => refuse(field)}>Submit</Button>
				{:else}<span></span>{/if}
				<CopyButton text={look.framework === 'react' ? react : code} title="{name} copied" next={name === 'swap' || name === 'refuse' ? 'Call it from an event handler, with the element you want to move.' : 'Put it on the element you want to move. It respects reduced motion.'} label="Copy {name}" iconOnly variant="ghost" />
			</div>
		</li>
	{/each}
</ul>
