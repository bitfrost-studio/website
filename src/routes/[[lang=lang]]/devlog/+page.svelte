<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { posts } from '#lib/devlog.ts';
	import { formatDate, href } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);
</script>

<Seo title={t.devlog.heading} description={t.devlog.intro} {lang} />

<section class="section">
	<div class="container narrow">
		<p class="eyebrow">// Log</p>
		<h1 class="section-title">{t.devlog.heading}</h1>
		<p class="lead">{t.devlog.intro}</p>

		<ol class="timeline">
			{#each posts as post (post.slug)}
				<li>
					<a class="entry pixel-box" href={href(`/devlog/${post.slug}`, lang)}>
						<span class="meta">
							<span class="tag">{post.tag}</span>
							<time datetime={post.date}>{formatDate(post.date, lang)}</time>
						</span>
						<h2>{post.title[lang]}</h2>
						<p>{post.summary[lang]}</p>
						<span class="more">{t.devlog.readMore} →</span>
					</a>
				</li>
			{:else}
				<li>{t.devlog.empty}</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.narrow {
		max-width: 48rem;
	}
	.timeline {
		list-style: none;
		margin: 0;
		padding: 0 0 0 1.75rem;
		display: grid;
		gap: 1.5rem;
		border-left: var(--px) dashed var(--shadow);
	}
	li {
		position: relative;
	}
	li::before {
		content: '';
		position: absolute;
		left: calc(-1.75rem - 8px);
		top: 1.75rem;
		width: 12px;
		height: 12px;
		background: var(--cyan);
		box-shadow: 0 0 0 var(--px) var(--bg);
	}
	.entry {
		display: block;
		padding: 1.5rem;
		color: var(--text);
		text-decoration: none;
		transition: transform 120ms steps(3);
	}
	.entry:hover {
		color: var(--text);
		transform: translateX(6px);
		border-color: var(--blue);
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.75rem;
		font-family: var(--font-mono);
		font-size: 1.15rem;
		color: var(--dim);
	}
	h2 {
		font-size: 1.6rem;
	}
	p {
		color: var(--muted);
	}
	.more {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		color: var(--cyan);
	}
</style>
