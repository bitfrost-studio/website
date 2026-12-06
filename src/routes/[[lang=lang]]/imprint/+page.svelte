<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { href } from '#lib/i18n.ts';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.lang);

	// Modelled on https://mrxmrq.de/impressum/. BitFrost Studio is a hobby project, not a company,
	// so it must not appear as the provider here.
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
				Marvin Bäumer<br />
				Ottenhauser Weg 1<br />
				33100 Paderborn<br />
				Deutschland
			</p>

			<h2>Kontakt</h2>
			<p>E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a></p>

			<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
			<p>Marvin Bäumer, Anschrift wie oben</p>

			<h2>Hinweis</h2>
			<p>
				Dies ist eine private, nicht kommerzielle Website. „BitFrost Studio“ ist der Name eines
				Hobbyprojekts und keine eingetragene Firma. Es gibt keine Werbung und keine
				kostenpflichtigen Angebote, alle Spiele sind kostenlos.
			</p>
			<p>
				Wie wir mit Daten umgehen, steht in der
				<a href={href('/privacy', 'de')}>Datenschutzerklärung</a>.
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
