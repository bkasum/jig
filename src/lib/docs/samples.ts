/* eslint jig/no-raw-color: off, jig/no-palette-class: off, jig/no-arbitrary-value: off, jig/no-raw-motion: off -- broken on purpose, this is the linter demo */

export const sample = `<div class="bg-[#fafafa] p-[13px] rounded-[11px]">
  <h2 class="text-[23px] text-gray-900">Upgrade</h2>
  <button
    class="bg-blue-600 px-4 duration-300 ease-out"
    onclick={() => gsap.to(card, {
      y: -8,
      duration: 0.35,
      ease: "power2.out"
    })}
  >
    Continue
  </button>
</div>`;

export const rules = [
	{ name: 'no-raw-color', bad: 'bg-[#0a0a0a]', good: 'bg-background', why: 'Hex, rgb, hsl and oklch live in the theme file.' },
	{ name: 'no-palette-class', bad: 'text-gray-500', good: 'text-muted-foreground', why: "Palette colors don't change in dark mode." },
	{ name: 'no-arbitrary-value', bad: 'p-[13px]', good: 'p-3', why: 'One-off sizes drift. Exact matches fix themselves.' },
	{ name: 'no-raw-motion', bad: 'duration: 0.35', good: 'duration.slow', why: 'Covers Tailwind classes, CSS and GSAP calls.' }
];
