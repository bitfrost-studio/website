<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.lang);

	// TODO: fill in the real details (required by § 5 DDG). Placeholders are in [brackets].
</script>

<Seo
	title={lang === 'de' ? 'Impressum' : 'Imprint'}
	description="Impressum / Legal notice"
	{lang}
/>

<section class="section">
	<div class="container legal pixel-box">
		<h1>{lang === 'de' ? 'Impressum' : 'Imprint'}</h1>
		{#if lang !== 'de'}
			<p class="note">
				This legal notice is required by German law and is therefore provided in German.
			</p>
		{/if}

		<div lang="de">
			<h2>Angaben gemäß § 5 DDG</h2>
			<p>
				[Vorname Nachname]<br />
				[Vorname Nachname]<br />
				BitFrost Studio<br />
				[Straße Hausnummer]<br />
				[PLZ Ort]<br />
				Deutschland
			</p>

			<h2>Kontakt</h2>
			<p>E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a></p>

			<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
			<p>[Vorname Nachname], Anschrift wie oben</p>

			<h2>Haftung für Links</h2>
			<p>
				Unsere Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
				Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
				Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige
				Links umgehend entfernen.
			</p>
		</div>
	</div>
</section>

<style>
	.legal {
		max-width: 48rem;
		padding: clamp(1.5rem, 4vw, 3rem);
	}
	h1 {
		font-size: clamp(2rem, 5vw, 2.75rem);
	}
	h2 {
		font-size: 1.35rem;
		margin-top: 2rem;
	}
	.note {
		color: var(--muted);
		font-style: italic;
	}
</style>
