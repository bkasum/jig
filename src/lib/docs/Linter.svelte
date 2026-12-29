<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { scanSource, type Finding } from '../../../lint/core.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import CodeLines from './CodeLines.svelte';
	import CodeWindow from './CodeWindow.svelte';
	import Editor from './Editor.svelte';
	import { rules, sample } from './samples.js';
	import Section from './Section.svelte';
	import { eslintConfig } from './site.js';
	import { light, look } from './state.svelte.js';

	let code = $state(sample);
	let editor: Editor;
	const findings = $derived(scanSource(code, light));
	const fixable = $derived(findings.filter((f) => f.replacement));

	const apply = (list: Finding[]) => {
		code = list.toSorted((a, b) => b.start - a.start).reduce((text, f) => text.slice(0, f.start) + f.replacement + text.slice(f.end), code);
	};
</script>

<Section id="linter" title="Go on, break it." lead="Type a hex code. The editor below runs the same rule engine as the ESLint plugin, and each suggestion is the closest token by eye, measured in OKLab.">
	<div class="grid gap-6 lg:grid-cols-12">
		<CodeWindow title="UpgradeCard.svelte" copy={code} copied={{ title: 'Code copied', next: findings.length ? `It still has ${findings.length} off-system ${findings.length === 1 ? 'value' : 'values'}. Use tokens fixes them.` : 'Every value is a token, so it passes the linter.' }} class="lg:col-span-7">
			<Editor bind:this={editor} bind:value={code} {findings} />
		</CodeWindow>
		<div class="flex min-w-0 flex-col lg:col-span-5 lg:pl-6">
			<div class="flex h-14 items-center justify-between border-b" aria-live="polite">
				<h3 class="flex items-center gap-2 font-medium">
					{#if findings.length}{findings.length} {findings.length === 1 ? 'problem' : 'problems'}{:else}<Check class="text-guide size-4" />Everything is on the system{/if}
				</h3>
				{#if fixable.length}
					<Button size="sm" class="px-3" onclick={() => apply(fixable)}>Use tokens</Button>
				{:else}
					<Button size="sm" variant="outline" class="px-3" onclick={() => (code = sample)}>Start over</Button>
				{/if}
			</div>
			<ul>
				{#each findings as f (f.start + f.raw)}
					<li class="border-b">
						<Button variant="ghost" class="h-auto w-full flex-wrap justify-between gap-x-4 rounded-none px-1 py-2.5 font-mono text-xs" onclick={() => editor.select(f)}>
							<span class="text-destructive">{f.raw}</span>
							<span>{f.replacement ?? 'needs a decision'}</span>
						</Button>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="mt-20 grid gap-6 lg:grid-cols-12">
		<ul class="border-t lg:col-span-7">
			{#each rules as rule (rule.name)}
				<li class="grid gap-1 border-b py-5 sm:grid-cols-2 sm:gap-6">
					<div><h3 class="font-semibold">{rule.name}</h3><p class="text-muted-foreground text-sm">{rule.why}</p></div>
					<p class="font-mono text-xs leading-6"><s class="text-destructive">{rule.bad}</s><br />{rule.good}</p>
				</li>
			{/each}
		</ul>
		<CodeWindow title="eslint.config.js" copy={eslintConfig(look.framework)} copied={{ title: 'ESLint config copied', next: 'Paste it into eslint.config.js, then run npx eslint . to check your project.' }} class="self-start lg:col-span-5"><CodeLines code={eslintConfig(look.framework)} /></CodeWindow>
	</div>
</Section>
