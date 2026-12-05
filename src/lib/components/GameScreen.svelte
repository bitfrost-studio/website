<script lang="ts">
	// Placeholder "screenshot" until we have real ones
	let { label }: { label: string } = $props();
</script>

<div class="screen" aria-hidden="true">
	<div class="dungeon">
		{#each Array.from({ length: 48 }, (_, i) => i) as i (i)}
			<span class="tile" style="--d: {(i * 37) % 11}"></span>
		{/each}
	</div>
	<span class="screen-label">{label}</span>
</div>

<style>
	.screen {
		position: relative;
		display: grid;
		place-items: center;
		aspect-ratio: 16 / 10;
		background: var(--bg);
		box-shadow: inset 0 0 0 var(--px) var(--shadow);
		overflow: hidden;
	}
	.screen::after {
		/* scanlines */
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(0deg, rgb(0 0 0 / 0.25) 0 2px, transparent 2px 4px);
		pointer-events: none;
	}
	.dungeon {
		position: absolute;
		inset: 12%;
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: 6px;
		opacity: 0.55;
	}
	.tile {
		background: var(--shadow);
		animation: pulse 2.4s steps(3) infinite;
		animation-delay: calc(var(--d) * -0.22s);
	}
	.tile:nth-child(7n + 3) {
		background: #35458b;
	}
	.tile:nth-child(11n + 5) {
		background: var(--violet);
	}
	@keyframes pulse {
		50% {
			opacity: 0.35;
		}
	}
	.screen-label {
		position: relative;
		z-index: 1;
		padding: 0.4rem 0.9rem;
		font-family: var(--font-mono);
		font-size: 1.4rem;
		color: var(--cyan);
		background: rgb(11 16 32 / 0.9);
		box-shadow: inset 0 0 0 2px var(--cyan);
	}
</style>
