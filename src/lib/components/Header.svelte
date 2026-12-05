<script lang="ts">
	import { page } from '$app/state';
	import logo from '#lib/assets/logo-small.png';
	import { href, locales, switchLocale, type Locale } from '#lib/i18n.ts';
	import type { Dict } from '#lib/content.ts';

	let { lang, t }: { lang: Locale; t: Dict } = $props();

	const links = $derived([
		{ path: '/#game', label: t.nav.game },
		{ path: '/#team', label: t.nav.team },
		{ path: '/devlog', label: t.nav.devlog },
		{ path: '/press', label: t.nav.press },
		{ path: '/#contact', label: t.nav.contact }
	]);
</script>

<a class="skip" href="#main">{t.nav.skip}</a>

<header>
	<div class="container bar">
		<a class="brand" href={href('/', lang)}>
			<img class="pixelated" src={logo} alt="" width="40" height="40" />
			<span>BitFrost <span class="studio">Studio</span></span>
		</a>

		<nav aria-label="Main">
			<ul>
				{#each links as link (link.path)}
					<li><a href={href(link.path, lang)}>{link.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="lang" role="group" aria-label={t.nav.language}>
			{#each locales as l (l)}
				<a
					href={switchLocale(page.url.pathname, l)}
					hreflang={l}
					lang={l}
					aria-current={l === lang ? 'true' : undefined}
				>
					{l.toUpperCase()}
				</a>
			{/each}
		</div>
	</div>
</header>

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -4rem;
		z-index: 100;
		padding: 0.5rem 1rem;
		background: var(--cyan);
		color: var(--bg);
		font-family: var(--font-pixel);
	}
	.skip:focus {
		top: 1rem;
	}

	header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: rgb(11 16 32 / 0.8);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-bottom: var(--px) solid var(--shadow);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		min-height: var(--header-h);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-family: var(--font-pixel);
		font-size: 1.35rem;
		font-weight: 600;
		color: var(--white);
		text-decoration: none;
		white-space: nowrap;
	}
	.brand img {
		width: 40px;
		height: 40px;
	}
	.brand:hover img {
		animation: wiggle 400ms steps(4);
	}
	.studio {
		color: var(--ice);
	}

	nav {
		margin-left: auto;
	}
	ul {
		display: flex;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	nav a {
		display: block;
		padding: 0.35rem 0.7rem;
		font-family: var(--font-mono);
		font-size: 1.35rem;
		color: var(--text);
		text-decoration: none;
	}
	nav a:hover {
		color: var(--cyan);
	}
	nav a:hover::before {
		content: '>';
		margin-right: 0.3rem;
		margin-left: -0.9rem;
		color: var(--cyan);
	}

	.lang {
		display: flex;
		box-shadow: inset 0 0 0 3px var(--shadow);
	}
	.lang a {
		padding: 0.15rem 0.55rem;
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--dim);
		text-decoration: none;
	}
	.lang a:hover {
		color: var(--white);
	}
	.lang a[aria-current='true'] {
		background: var(--shadow);
		color: var(--cyan);
	}

	@keyframes wiggle {
		25% {
			transform: rotate(-8deg);
		}
		75% {
			transform: rotate(8deg);
		}
	}

	@media (max-width: 52rem) {
		.bar {
			flex-wrap: wrap;
			gap: 0 1rem;
			padding-block: 0.5rem;
		}
		.lang {
			margin-left: auto;
		}
		nav {
			order: 3;
			width: 100%;
			margin: 0 -0.7rem;
			overflow-x: auto;
			scrollbar-width: none;
		}
		nav a {
			padding: 0.35rem 0.5rem;
			font-size: 1.2rem;
		}
		nav a:hover::before {
			content: none;
		}
	}
</style>
