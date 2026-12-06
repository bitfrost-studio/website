<script lang="ts">
	import DownloadButton from '#lib/components/DownloadButton.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { games } from '#lib/games.ts';
	import { href } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);
</script>

<Seo title={t.games.title} description={t.games.intro} {lang} />

<section class="section">
	<div class="container">
		<p class="eyebrow">// Games</p>
		<h1 class="section-title">{t.games.title}</h1>
		<p class="lead">{t.games.intro}</p>

		<ul class="games">
			{#each games as game (game.slug)}
				<li class="card pixel-box">
					<div class="tags">
						{#each game.tags as tag (tag)}
							<span class="tag">{tag}</span>
						{/each}
					</div>
					<h2><a href={href(`/games/${game.slug}`, lang)}>{game.title}</a></h2>
					<p>{game.pitch[lang]}</p>
					<p class="status">{game.status[lang]} · {game.progress}%</p>
					<div class="actions">
						<a class="btn btn-ghost" href={href(`/games/${game.slug}`, lang)}>{t.game.more} →</a>
						<DownloadButton {game} {t} />
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.games {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(22rem, 1fr));
		gap: 1.5rem;
	}
	.card {
		display: flex;
		flex-direction: column;
		padding: 1.75rem;
	}
	.tags {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	h2 {
		font-size: 1.75rem;
	}
	h2 a {
		color: var(--white);
		text-decoration: none;
	}
	h2 a:hover {
		color: var(--cyan);
	}
	p {
		color: var(--muted);
	}
	.status {
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--cyan);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: auto;
	}
</style>
