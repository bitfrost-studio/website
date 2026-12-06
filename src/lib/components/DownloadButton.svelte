<script lang="ts">
	import type { Dict } from '#lib/content.ts';
	import { downloadPath, type Game } from '#lib/games.ts';

	let { game, t }: { game: Game; t: Dict } = $props();
</script>

<div class="download">
	{#if game.download}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- game file, not a route -->
		<a class="btn btn-primary" href={downloadPath(game.download)} download>↓ {t.game.download}</a>
		<span class="meta">
			{t.game.version}
			{game.download.version} · {game.download.size} · .exe
		</span>
	{:else}
		<span class="btn" aria-disabled="true">{t.game.downloadSoon}</span>
	{/if}
</div>

<style>
	.download {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	.meta {
		font-family: var(--font-mono);
		font-size: 1.15rem;
		color: var(--dim);
	}
</style>
