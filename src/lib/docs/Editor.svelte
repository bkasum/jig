<script lang="ts">
	import type { Finding } from '../../../lint/core.js';

	let { value = $bindable(), findings }: { value: string; findings: Finding[] } = $props();
	let area: HTMLTextAreaElement;

	const parts = $derived.by(() => {
		const out: { text: string; bad: boolean }[] = [];
		let at = 0;
		for (const f of findings) {
			if (f.start < at) continue;
			out.push({ text: value.slice(at, f.start), bad: false }, { text: value.slice(f.start, f.end), bad: true });
			at = f.end;
		}
		return [...out, { text: value.slice(at), bad: false }];
	});

	export function select(finding: Finding) {
		area.focus();
		area.setSelectionRange(finding.start, finding.end);
	}
</script>

<div class="relative min-h-80 flex-1 font-mono text-sm leading-7">
	<pre class="text-code-muted p-5 whitespace-pre-wrap [overflow-wrap:anywhere]" aria-hidden="true">{#each parts as part, i (i)}{#if part.bad}<mark class="text-code-foreground decoration-code-error bg-code-error/15 underline decoration-wavy underline-offset-4">{part.text}</mark>{:else}{part.text}{/if}{/each}{'\n'}</pre>
	<textarea bind:this={area} bind:value class="caret-code-foreground selection:bg-code-foreground/20 absolute inset-0 size-full resize-none overflow-hidden bg-transparent p-5 [overflow-wrap:anywhere] text-transparent outline-none selection:text-transparent" spellcheck="false" autocapitalize="off" aria-label="Code to check"></textarea>
</div>
