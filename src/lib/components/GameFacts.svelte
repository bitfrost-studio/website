<script lang="ts">
	import type { Dict } from '#lib/content.ts';
	import type { Game } from '#lib/games.ts';
	import type { Locale } from '#lib/i18n.ts';

	let { game, t, lang }: { game: Game; t: Dict; lang: Locale } = $props();
</script>

<dl class="facts">
	<div>
		<dt>{t.game.status}</dt>
		<dd>{game.status[lang]}</dd>
	</div>
	<div>
		<dt>{t.game.platforms}</dt>
		<dd>{t.game.platformsValue}</dd>
	</div>
	<div>
		<dt>{t.game.release}</dt>
		<dd>{game.release[lang]}</dd>
	</div>
	<div>
		<dt>{t.game.price}</dt>
		<dd>{t.game.priceValue}</dd>
	</div>
</dl>

<div class="progress">
	<span>{t.game.progressLabel}</span>
	<div
		class="bar"
		role="progressbar"
		aria-label={t.game.progressLabel}
		aria-valuemin="0"
		aria-valuemax="100"
		aria-valuenow={game.progress}
	>
		<div class="fill" style="width: {game.progress}%"></div>
	</div>
	<span class="pct">{game.progress}%</span>
</div>

<style>
	.facts {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
		margin: 0 0 1.5rem;
	}
	.facts dt {
		font-family: var(--font-mono);
		font-size: 1.15rem;
		color: var(--dim);
		text-transform: uppercase;
	}
	.facts dd {
		margin: 0;
		color: var(--white);
		font-weight: 600;
	}

	.progress {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 0.35rem 1rem;
		margin-bottom: 1.75rem;
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--muted);
	}
	.progress > span:first-child {
		grid-column: 1 / -1;
	}
	.bar {
		height: 1.25rem;
		padding: 3px;
		background: var(--bg);
		box-shadow: inset 0 0 0 3px var(--shadow);
	}
	.fill {
		height: 100%;
		background: repeating-linear-gradient(90deg, var(--cyan) 0 10px, var(--sky) 10px 12px);
	}
	.pct {
		color: var(--cyan);
	}
</style>
