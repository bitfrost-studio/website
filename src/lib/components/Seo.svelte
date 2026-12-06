<script lang="ts">
	// Per-page <title>, description, Open Graph tags and hreflang alternates.
	import { page } from '$app/state';
	import { absoluteUrl, locales, type Locale } from '#lib/i18n.ts';
	import { site } from '#lib/site.ts';

	let {
		title,
		description,
		lang,
		type = 'website'
	}: { title?: string; description: string; lang: Locale; type?: 'website' | 'article' } = $props();

	const fullTitle = $derived(title ? `${title} | ${site.name}` : site.name);
	const canonical = $derived(site.url + page.url.pathname);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#each locales as l (l)}
		<link rel="alternate" hreflang={l} href={absoluteUrl(site.url, page.url.pathname, l)} />
	{/each}
	<link
		rel="alternate"
		hreflang="x-default"
		href={absoluteUrl(site.url, page.url.pathname, 'en')}
	/>

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="{site.url}/og-banner.png" />
	<meta property="og:locale" content={lang === 'de' ? 'de_DE' : 'en_US'} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
