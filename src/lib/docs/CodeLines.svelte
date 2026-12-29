<script lang="ts">
	import { highlight, TONES } from './highlight.js';

	let { code, swatches = {} }: { code: string; swatches?: Record<string, string> } = $props();

	const hasSwatches = $derived(Object.keys(swatches).length > 0);
	const lines = $derived(code.split('\n'));
	const swatchOf = (line: string) => swatches[/^\s*--([\w-]+):/.exec(line)?.[1] ?? ''];
</script>

<pre class="overflow-auto py-5 font-mono text-sm leading-7"><code class="block w-max min-w-full">{#each lines as line, i (i)}<span class="hover:bg-code-foreground/5 flex px-5"><span class="text-code-muted w-8 shrink-0 pr-4 text-right opacity-70 select-none" aria-hidden="true">{i + 1}</span>{#if swatchOf(line)}<span class="ring-code-foreground/25 my-auto mr-3 ml-4 size-3 shrink-0 rounded-full ring-1" style:background={swatchOf(line)}></span>{:else}<span class={['shrink-0', hasSwatches ? 'w-10' : 'w-4']}></span>{/if}<span>{#each highlight(line) as token, j (j)}<span class={TONES[token.tone]}>{token.text}</span>{/each}&nbsp;</span></span>{/each}</code></pre>
