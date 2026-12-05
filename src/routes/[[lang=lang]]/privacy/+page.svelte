<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { href } from '#lib/i18n.ts';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.lang);

	// TODO: have this checked before going live. Placeholders are in [brackets].
</script>

<Seo
	title={lang === 'de' ? 'Datenschutz' : 'Privacy policy'}
	description={lang === 'de' ? 'Datenschutzerklärung' : 'Privacy policy'}
	{lang}
/>

<section class="section">
	<div class="container legal pixel-box">
		{#if lang === 'de'}
			<h1>Datenschutzerklärung</h1>

			<h2>1. Das Wichtigste in Kürze</h2>
			<p>
				Diese Website setzt keine Cookies, verwendet kein Tracking und keine Analyse-Tools und lädt
				keine Inhalte von Drittanbietern (auch Schriftarten werden lokal ausgeliefert).
			</p>

			<h2>2. Verantwortliche</h2>
			<p>
				Verantwortlich für die Datenverarbeitung auf dieser Website sind die im
				<a href={href('/imprint', lang)}>Impressum</a> genannten Personen.<br />
				E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
			</p>

			<h2>3. Hosting und Auslieferung</h2>
			<p>
				Die Website wird auf einem eigenen Server in [Land] betrieben. Die Auslieferung erfolgt über
				Cloudflare (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA), das als
				Netzwerk- und Sicherheitsdienst vorgeschaltet ist. Dabei werden technisch notwendige Daten
				wie IP-Adresse, Zeitpunkt des Abrufs, abgerufene Seite, Browsertyp und Betriebssystem
				verarbeitet, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist
				Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb).
				Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen:
				<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer">
					cloudflare.com/privacypolicy
				</a>.
			</p>

			<h2>4. Kontakt per E-Mail</h2>
			<p>
				Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine Angaben, um deine Anfrage zu
				beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Daten werden gelöscht, sobald sie für
				diesen Zweck nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten
				bestehen.
			</p>

			<h2>5. Deine Rechte</h2>
			<p>
				Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
				Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung (Art. 15–21 DSGVO). Außerdem
				kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO).
			</p>

			<p class="note">Stand: [Datum]</p>
		{:else}
			<h1>Privacy policy</h1>

			<h2>1. The short version</h2>
			<p>
				This website sets no cookies, uses no tracking or analytics and loads nothing from third
				parties (even fonts are served from our own server).
			</p>

			<h2>2. Controller</h2>
			<p>
				The people named in the <a href={href('/imprint', lang)}>imprint</a> are responsible for
				data processing on this website.<br />
				Email: <a href={`mailto:${site.email}`}>{site.email}</a>
			</p>

			<h2>3. Hosting and delivery</h2>
			<p>
				The website runs on our own server in [country] and is delivered through Cloudflare
				(Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA) as a network and security
				service. Technically necessary data such as IP address, time of access, requested page,
				browser and operating system are processed to deliver the website and protect it against
				attacks. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure and stable
				operation). Cloudflare is certified under the EU-US Data Privacy Framework. More
				information:
				<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer">
					cloudflare.com/privacypolicy
				</a>.
			</p>

			<h2>4. Contact by email</h2>
			<p>
				If you email us, we process your details to answer your request (Art. 6(1)(b) or (f) GDPR).
				The data is deleted once it is no longer needed for this purpose and no legal retention
				obligations apply.
			</p>

			<h2>5. Your rights</h2>
			<p>
				You have the right to access, rectification, erasure, restriction of processing, data
				portability and to object to processing (Art. 15–21 GDPR). You can also lodge a complaint
				with a data protection supervisory authority (Art. 77 GDPR).
			</p>

			<p class="note">Last updated: [date]</p>
		{/if}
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
	p {
		color: var(--text);
	}
	.note {
		margin-top: 2rem;
		color: var(--dim);
	}
</style>
