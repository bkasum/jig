<script lang="ts">
	import { gsap } from 'gsap';
	let box: HTMLElement;
	const chart = { stroke: '#ff5500' };
	const issue = 'Closes issue #123';
	const open = () => gsap.to(box, { y: 0, duration: 0.35, ease: 'power2.out' });
	const heading = document.querySelector('#fade');
</script>

<a href="#facade" class="bg-[#2563eb] p-[13px] text-white">{issue}</a>
<div class={['p-[16px]', open && 'duration-300']} style="color: rgb(10 10 10)">{chart.stroke}</div>
<p class="bg-primary p-4 rounded-lg duration-fast ease-enter w-[calc(100%-1rem)]" style:color="var(--guide)">Fine</p>

<style>
	p {
		border: 1px solid #eee;
		transition: opacity 200ms;
	}
</style>
