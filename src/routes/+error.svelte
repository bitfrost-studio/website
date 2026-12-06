<script lang="ts">
	import { page } from '$app/state';
	import logo from '#lib/assets/logo-small.png';
	import { dictionaries } from '#lib/content.ts';
	import { href, localeFromPath } from '#lib/i18n.ts';

	// Layout data may be missing if the error happened in a load function, so derive it from the URL
	const lang = $derived(localeFromPath(page.url.pathname));
	const t = $derived(dictionaries[lang].error);
	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} | BitFrost Studio</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="section">
	<div class="container error">
		<img class="pixelated ghost" src={logo} alt="" width="96" height="96" />
		<p class="code">ERROR {page.status}</p>
		<h1>{notFound ? t.notFoundTitle : t.otherTitle}</h1>
		<p class="text">{notFound ? t.notFoundText : t.otherText}</p>
		<a class="btn btn-primary" href={href('/', lang)}>↻ {t.respawn}</a>
	</div>
</section>

<style>
	.error {
		display: grid;
		justify-items: center;
		text-align: center;
		padding-block: 4rem;
	}
	.ghost {
		opacity: 0.5;
		filter: grayscale(1);
		animation: drift 2.4s steps(6) infinite;
	}
	.code {
		font-family: var(--font-mono);
		font-size: 1.5rem;
		color: var(--purple);
		margin: 1.5rem 0 0.25rem;
	}
	h1 {
		font-size: clamp(2.5rem, 8vw, 5rem);
		color: #ff6b9a;
		text-shadow: var(--px) var(--px) 0 var(--shadow);
	}
	.text {
		color: var(--muted);
		max-width: 30rem;
		margin: 0 0 2rem;
	}
	@keyframes drift {
		50% {
			transform: translateY(-10px);
		}
	}
</style>
