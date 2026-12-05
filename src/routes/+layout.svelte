<script lang="ts">
	import '@fontsource/pixelify-sans/400.css';
	import '@fontsource/pixelify-sans/600.css';
	import '@fontsource/vt323/400.css';
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Starfield from '#lib/components/Starfield.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// <html lang> is set on the server (hooks.server.ts), keep it in sync on client navigation
	$effect(() => {
		document.documentElement.lang = data.lang;
	});
</script>

<Starfield />
<Header lang={data.lang} t={data.t} />

<main id="main" tabindex="-1">
	{@render children()}
</main>

<Footer lang={data.lang} t={data.t} commit={data.commit} builtAt={data.builtAt} />

<style>
	main {
		outline: none;
		min-height: calc(100vh - var(--header-h) - 10rem);
	}
</style>
