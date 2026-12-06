<script lang="ts">
	// Generated, mirrored pixel avatar (like an identicon) in the studio colours.
	// Used as placeholder until real team pictures exist.
	let { seed, size = 112 }: { seed: string; size?: number } = $props();

	const GRID = 8;
	const PALETTES = [
		['#7df9ff', '#5ad1ff', '#4f9dff'],
		['#4f9dff', '#6b6bff', '#9b5cff'],
		['#9b5cff', '#c86bff', '#7df9ff']
	];

	// Small deterministic PRNG (mulberry32) seeded from the string
	function prng(text: string) {
		let a = 0;
		for (const ch of text) a = (Math.imul(a ^ ch.charCodeAt(0), 2654435761) >>> 0) + 1;
		return () => {
			a = (a + 0x6d2b79f5) >>> 0;
			let t = a;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	const pixels = $derived.by(() => {
		const rand = prng(seed);
		const palette = PALETTES[Math.floor(rand() * PALETTES.length)];
		const out: { x: number; y: number; color: string }[] = [];
		for (let y = 1; y < GRID - 1; y++) {
			for (let x = 1; x < GRID / 2; x++) {
				if (rand() < 0.55) {
					const color =
						palette[Math.min(palette.length - 1, Math.floor((y / GRID) * palette.length))];
					out.push({ x, y, color }, { x: GRID - 1 - x, y, color });
				}
			}
		}
		return out;
	});
</script>

<svg
	viewBox="0 0 {GRID} {GRID}"
	width={size}
	height={size}
	shape-rendering="crispEdges"
	aria-hidden="true"
>
	<rect width={GRID} height={GRID} fill="#0b1020" />
	{#each pixels as p (`${p.x}-${p.y}`)}
		<rect x={p.x} y={p.y} width="1" height="1" fill={p.color} />
	{/each}
</svg>

<style>
	svg {
		display: block;
	}
</style>
