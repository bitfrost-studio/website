<script lang="ts">
	import DownloadButton from '#lib/components/DownloadButton.svelte';
	import GameFacts from '#lib/components/GameFacts.svelte';
	import GameScreen from '#lib/components/GameScreen.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { storySections } from '#lib/games.ts';
	import { href } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);
	const game = $derived(data.game);
</script>

<Seo title={game.title} description={game.pitch[lang]} {lang} />

<article class="section">
	<div class="container">
		<a class="back" href={href('/games', lang)}>← {t.games.back}</a>

		<header class="intro">
			<div>
				<div class="tags">
					{#each game.tags as tag (tag)}
						<span class="tag">{tag}</span>
					{/each}
				</div>
				<h1>{game.title}</h1>
				<p class="lead">{game.pitch[lang]}</p>
				<ul class="features">
					{#each game.features[lang] as feature (feature)}
						<li>{feature}</li>
					{/each}
				</ul>
			</div>
			<GameScreen label={t.game.screenshotsSoon} />
		</header>

		<section class="download pixel-box" aria-labelledby="download">
			<div>
				<h2 id="download">{t.game.download}</h2>
				<p>{t.game.downloadNote}</p>
				<DownloadButton {game} {t} />
			</div>
			<div>
				<GameFacts {game} {t} {lang} />
			</div>
		</section>

		<div class="story">
			{#each storySections as section (section)}
				<section class="pixel-box" aria-labelledby={section}>
					<h2 id={section}>{t.game.story[section]}</h2>
					{#each game.story[section][lang] as paragraph, i (i)}
						<p>{paragraph}</p>
					{/each}
				</section>
			{/each}
		</div>
	</div>
</article>

<style>
	.back {
		display: inline-block;
		margin-bottom: 2rem;
		font-family: var(--font-mono);
		font-size: 1.3rem;
		text-decoration: none;
	}
	.intro {
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		gap: 2.5rem;
		align-items: center;
		margin-bottom: 3rem;
	}
	.tags {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	h1 {
		font-size: clamp(2.25rem, 6vw, 3.5rem);
		margin-bottom: 1rem;
	}
	.features {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.35rem;
	}
	.features li::before {
		content: '◆';
		margin-right: 0.6rem;
		color: var(--cyan);
		font-size: 0.8em;
	}

	.download {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2.5rem;
		padding: clamp(1.5rem, 4vw, 2.5rem);
		margin-bottom: 3rem;
		background:
			radial-gradient(ellipse at top left, rgb(125 249 255 / 0.12), transparent 60%), var(--bg-card);
	}
	.download h2 {
		font-size: 1.75rem;
	}
	.download p {
		color: var(--muted);
		margin: 0 0 1.5rem;
	}

	.story {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
		gap: 1.5rem;
	}
	.story section {
		padding: 1.75rem;
	}
	.story h2 {
		font-size: 1.5rem;
	}
	.story p {
		color: var(--muted);
	}
	.story p:last-child {
		margin-bottom: 0;
	}

	@media (max-width: 52rem) {
		.intro,
		.download {
			grid-template-columns: 1fr;
		}
	}
</style>
