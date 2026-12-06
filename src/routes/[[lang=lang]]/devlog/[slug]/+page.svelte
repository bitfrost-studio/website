<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { formatDate, href } from '#lib/i18n.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);
	const post = $derived(data.post);
</script>

<Seo title={post.title[lang]} description={post.summary[lang]} {lang} type="article" />

<article class="section">
	<div class="container narrow">
		<a class="back" href={href('/devlog', lang)}>← {t.devlog.back}</a>
		<header>
			<span class="meta">
				<span class="tag">{post.tag}</span>
				<time datetime={post.date}>{formatDate(post.date, lang)}</time>
			</span>
			<h1>{post.title[lang]}</h1>
		</header>
		<div class="body pixel-box">
			{#each post.body[lang] as paragraph, i (i)}
				<p>{paragraph}</p>
			{/each}
		</div>
	</div>
</article>

<style>
	.narrow {
		max-width: 46rem;
	}
	.back {
		display: inline-block;
		margin-bottom: 2rem;
		font-family: var(--font-mono);
		font-size: 1.3rem;
		text-decoration: none;
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1rem;
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--dim);
	}
	h1 {
		font-size: clamp(2rem, 5vw, 3rem);
		margin-bottom: 2rem;
	}
	.body {
		padding: clamp(1.5rem, 4vw, 2.5rem);
		font-size: 1.125rem;
	}
	.body p:first-child {
		margin-top: 0;
	}
	.body p:last-child {
		margin-bottom: 0;
	}
</style>
