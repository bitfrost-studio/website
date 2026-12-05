<script lang="ts">
	import { href, type Locale } from '#lib/i18n.ts';
	import type { Dict } from '#lib/content.ts';
	import { site } from '#lib/site.ts';

	let { lang, t, commit, builtAt }: { lang: Locale; t: Dict; commit: string; builtAt: string } =
		$props();

	const year = new Date().getFullYear();
</script>

<footer>
	<div class="container inner">
		<p class="copy">© {year} {site.name}. {t.footer.made}</p>
		<nav aria-label="Footer">
			<a href={href('/press', lang)}>{t.footer.press}</a>
			<a href={href('/imprint', lang)}>{t.footer.imprint}</a>
			<a href={href('/privacy', lang)}>{t.footer.privacy}</a>
		</nav>
		<p class="build" title={builtAt}>build <code>{commit}</code></p>
	</div>
</footer>

<style>
	footer {
		margin-top: 4rem;
		border-top: var(--px) solid var(--shadow);
		background: rgb(11 16 32 / 0.85);
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--dim);
	}
	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 2rem;
		padding-block: 1.5rem;
	}
	p {
		margin: 0;
	}
	nav {
		display: flex;
		gap: 1.25rem;
	}
	a {
		color: var(--muted);
		text-decoration: none;
	}
	a:hover {
		color: var(--cyan);
	}
	.build {
		margin-left: auto;
		opacity: 0.6;
	}
	code {
		font-family: inherit;
	}
</style>
