<script lang="ts">
	import banner from '#lib/assets/banner.png';
	import logo from '#lib/assets/logo.png';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);

	// Files live in static/press/ so their URLs stay stable for journalists
	const downloads = [
		{ file: '/press/bitfrost-logo-512.png', label: 'Logo', size: '512 × 512 PNG', preview: logo },
		{
			file: '/press/bitfrost-logo-200.png',
			label: 'Logo (small)',
			size: '200 × 200 PNG',
			preview: logo
		},
		{ file: '/press/bitfrost-banner.png', label: 'Banner', size: '900 × 220 PNG', preview: banner }
	];
</script>

<Seo title={t.press.title} description={t.press.intro} {lang} />

<section class="section">
	<div class="container">
		<p class="eyebrow">// Press</p>
		<h1 class="section-title">{t.press.title}</h1>
		<p class="lead">{t.press.intro}</p>

		<div class="grid">
			<div class="pixel-box card">
				<h2>{t.press.factsheet}</h2>
				<dl>
					{#each t.press.facts as fact (fact.label)}
						<dt>{fact.label}</dt>
						<dd>{fact.value}</dd>
					{/each}
					<dt>Web</dt>
					<dd><a href={site.url} rel="external">{site.url.replace('https://', '')}</a></dd>
				</dl>
			</div>

			<div class="pixel-box card">
				<h2>{t.press.about}</h2>
				<p>{t.press.aboutText}</p>
				<h2 class="mt">{t.press.contact}</h2>
				<p><a href={`mailto:${site.email}`}>{site.email}</a></p>
			</div>
		</div>

		<h2 class="mt-lg">{t.press.assets}</h2>
		<ul class="assets">
			{#each downloads as d (d.file)}
				<li class="pixel-box">
					<div class="preview"><img class="pixelated" src={d.preview} alt={d.label} /></div>
					<div class="asset-info">
						<strong>{d.label}</strong>
						<span>{d.size}</span>
					</div>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- static file, not a route -->
					<a class="btn btn-ghost" href={d.file} download>↓ {t.press.download}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	h2 {
		font-size: 1.6rem;
	}
	.mt {
		margin-top: 2rem;
	}
	.mt-lg {
		margin-top: 4rem;
		font-size: 2rem;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
	}
	.card {
		padding: 2rem;
	}
	.card p {
		color: var(--muted);
	}
	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.6rem 1.5rem;
		margin: 0;
	}
	dt {
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--dim);
		text-transform: uppercase;
	}
	dd {
		margin: 0;
		color: var(--white);
	}
	.assets {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
		gap: 1.5rem;
	}
	.assets li {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1.25rem;
	}
	.preview {
		display: grid;
		place-items: center;
		height: 10rem;
		background: var(--bg);
		box-shadow: inset 0 0 0 3px var(--shadow);
	}
	.preview img {
		max-height: 8.5rem;
		width: auto;
	}
	.asset-info {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 1.25rem;
	}
	.asset-info span {
		color: var(--dim);
	}
	.assets .btn {
		align-self: flex-start;
	}
	@media (max-width: 52rem) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
