export type Token = { text: string; tone: 'plain' | 'muted' | 'number' };

const PATTERNS: [RegExp, Token['tone']][] = [
	[/^\/\*.*?\*\//, 'muted'],
	[/^@[\w-]+/, 'muted'],
	[/^--[\w-]+:?/, 'muted'],
	[/^(?:var|calc|oklch|cubic-bezier)\(?/, 'muted'],
	[/^-?\d*\.?\d+(?:%|rem|px|ms|s)?/, 'number'],
	[/^\*/, 'number'],
	[/^['"][^'"]*['"]/, 'number'],
	[/^[\w-]+/, 'plain'],
	[/^\s+|^./, 'plain']
];

/** One line of CSS or JS as colored pieces. Small on purpose. */
export function highlight(line: string): Token[] {
	const tokens: Token[] = [];
	for (let rest = line; rest; ) {
		for (const [pattern, tone] of PATTERNS) {
			const text = pattern.exec(rest)?.[0];
			if (!text) continue;
			tokens.push({ text, tone });
			rest = rest.slice(text.length);
			break;
		}
	}
	return tokens;
}

export const TONES = {
	plain: 'text-code-foreground',
	muted: 'text-code-muted',
	number: 'text-code-number'
};
