<script lang="ts">
	import logo from '#lib/assets/logo.png';
	import PixelAvatar from '#lib/components/PixelAvatar.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { posts } from '#lib/devlog.ts';
	import { formatDate, href } from '#lib/i18n.ts';
	import { site } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.t);
	const lang = $derived(data.lang);

	// TODO: bump as the game progresses (0-100)
	const progress = 15;
	const latest = posts.slice(0, 3);
</script>

<Seo description={t.meta.description} {lang} />

<!-- HERO -->
<section class="hero">
	<div class="container hero-inner">
		<div class="hero-logo">
			<img class="pixelated" src={logo} alt="BitFrost Studio logo" width="256" height="256" />
		</div>
		<div>
			<p class="eyebrow">{t.hero.eyebrow}</p>
			<h1>BitFrost <span class="gradient-text">Studio</span></h1>
			<p class="tagline">
				<span class="prompt">&gt;</span>
				{t.hero.tagline}<span class="cursor"></span>
			</p>
			<div class="actions">
				<a class="btn btn-primary" href={href('/#game', lang)}>▶ {t.hero.ctaGame}</a>
				<a class="btn btn-ghost" href={href('/devlog', lang)}>{t.hero.ctaDevlog}</a>
			</div>
		</div>
	</div>
</section>

<!-- CURRENT GAME -->
<section id="game" class="section">
	<div class="container">
		<p class="eyebrow">// {t.game.heading}</p>
		<div class="game pixel-box">
			<div class="screen" aria-hidden="true">
				<div class="dungeon">
					{#each Array.from({ length: 48 }, (_, i) => i) as i (i)}
						<span class="tile" style="--d: {(i * 37) % 11}"></span>
					{/each}
				</div>
				<span class="screen-label">{t.game.screenshotsSoon}</span>
			</div>
			<div class="game-info">
				<div class="tags">
					<span class="tag">{t.game.genre}</span>
					<span class="tag">Pixel art</span>
				</div>
				<h2 class="section-title">{t.game.codename}</h2>
				<p>{t.game.pitch}</p>
				<ul class="features">
					{#each t.game.features as feature (feature)}
						<li>{feature}</li>
					{/each}
				</ul>

				<dl class="facts">
					<div>
						<dt>{t.game.status}</dt>
						<dd>{t.game.statusValue}</dd>
					</div>
					<div>
						<dt>{t.game.platforms}</dt>
						<dd>{t.game.platformsValue}</dd>
					</div>
					<div>
						<dt>{t.game.release}</dt>
						<dd>{t.game.releaseValue}</dd>
					</div>
				</dl>

				<div class="progress">
					<span>{t.game.progressLabel}</span>
					<div
						class="bar"
						role="progressbar"
						aria-label={t.game.progressLabel}
						aria-valuemin="0"
						aria-valuemax="100"
						aria-valuenow={progress}
					>
						<div class="fill" style="width: {progress}%"></div>
					</div>
					<span class="pct">{progress}%</span>
				</div>

				<span class="btn" aria-disabled="true">{t.game.wishlistSoon}</span>
			</div>
		</div>
	</div>
</section>

<!-- ABOUT -->
<section id="about" class="section">
	<div class="container about">
		<div>
			<p class="eyebrow">// About</p>
			<h2 class="section-title">{t.about.heading}</h2>
			{#each t.about.text as paragraph (paragraph)}
				<p class="about-text">{paragraph}</p>
			{/each}
		</div>
		<ul class="stats">
			{#each t.about.stats as stat (stat.label)}
				<li class="pixel-box">
					<strong class="gradient-text">{stat.value}</strong>
					<span>{stat.label}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- TEAM -->
<section id="team" class="section">
	<div class="container">
		<p class="eyebrow">// Party</p>
		<h2 class="section-title">{t.team.heading}</h2>
		<p class="lead">{t.team.intro}</p>
		<ul class="team">
			{#each t.team.members as member (member.seed)}
				<li class="member pixel-box">
					<div class="avatar"><PixelAvatar seed={member.seed} /></div>
					<h3>{member.name}</h3>
					<p class="role">{member.role}</p>
					<p class="bio">{member.bio}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- DEVLOG -->
<section id="devlog" class="section">
	<div class="container">
		<div class="row">
			<div>
				<p class="eyebrow">// Log</p>
				<h2 class="section-title">{t.devlog.heading}</h2>
				<p class="lead">{t.devlog.intro}</p>
			</div>
			<a class="btn btn-ghost" href={href('/devlog', lang)}>{t.devlog.all} →</a>
		</div>
		<ul class="posts">
			{#each latest as post (post.slug)}
				<li>
					<a class="post pixel-box" href={href(`/devlog/${post.slug}`, lang)}>
						<span class="meta">
							<span class="tag">{post.tag}</span>
							<time datetime={post.date}>{formatDate(post.date, lang)}</time>
						</span>
						<h3>{post.title[lang]}</h3>
						<p>{post.summary[lang]}</p>
						<span class="more">{t.devlog.readMore} →</span>
					</a>
				</li>
			{:else}
				<li>{t.devlog.empty}</li>
			{/each}
		</ul>
	</div>
</section>

<!-- CONTACT -->
<section id="contact" class="section">
	<div class="container">
		<div class="contact pixel-box">
			<p class="eyebrow">// Contact</p>
			<h2 class="section-title">{t.contact.heading}</h2>
			<p class="lead">{t.contact.text}</p>
			<a class="btn btn-primary" href={`mailto:${site.email}`}>✉ {t.contact.email}</a>
			<p class="follow">{t.contact.follow}</p>
			<ul class="socials">
				{#each site.socials as social (social.name)}
					<li>
						{#if social.url}
							<a
								class="btn btn-ghost"
								href={social.url}
								rel="me external noopener noreferrer"
								target="_blank"
							>
								{social.name}
							</a>
						{:else}
							<span class="btn" aria-disabled="true">
								{social.name} <small>({t.contact.soon})</small>
							</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	/* ---------- hero ---------- */
	.hero {
		min-height: calc(100vh - var(--header-h));
		display: grid;
		align-items: center;
		padding-block: 3rem;
	}
	.hero-inner {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: clamp(2rem, 6vw, 5rem);
	}
	.hero-logo img {
		width: clamp(10rem, 28vw, 18rem);
		filter: drop-shadow(0 0 2.5rem rgb(79 157 255 / 0.35));
		animation: float 3.2s steps(8) infinite;
	}
	h1 {
		font-size: clamp(3rem, 9vw, 6.5rem);
		margin-bottom: 1rem;
	}
	.tagline {
		font-family: var(--font-mono);
		font-size: clamp(1.4rem, 3vw, 1.9rem);
		color: var(--ice);
		margin: 0 0 2rem;
	}
	.prompt {
		color: var(--cyan);
	}
	.cursor {
		display: inline-block;
		width: 0.55em;
		height: 1em;
		margin-left: 0.2em;
		vertical-align: -0.12em;
		background: var(--cyan);
		animation: blink 1s steps(1) infinite;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}

	@keyframes float {
		50% {
			transform: translateY(-12px);
		}
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	/* ---------- game ---------- */
	.game {
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		gap: 2.5rem;
		padding: clamp(1.25rem, 3vw, 2.5rem);
	}
	.screen {
		position: relative;
		display: grid;
		place-items: center;
		aspect-ratio: 16 / 10;
		background: var(--bg);
		box-shadow: inset 0 0 0 var(--px) var(--shadow);
		overflow: hidden;
	}
	.screen::after {
		/* scanlines */
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(0deg, rgb(0 0 0 / 0.25) 0 2px, transparent 2px 4px);
		pointer-events: none;
	}
	.dungeon {
		position: absolute;
		inset: 12%;
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: 6px;
		opacity: 0.55;
	}
	.tile {
		background: var(--shadow);
		animation: pulse 2.4s steps(3) infinite;
		animation-delay: calc(var(--d) * -0.22s);
	}
	.tile:nth-child(7n + 3) {
		background: #35458b;
	}
	.tile:nth-child(11n + 5) {
		background: var(--violet);
	}
	@keyframes pulse {
		50% {
			opacity: 0.35;
		}
	}
	.screen-label {
		position: relative;
		z-index: 1;
		padding: 0.4rem 0.9rem;
		font-family: var(--font-mono);
		font-size: 1.4rem;
		color: var(--cyan);
		background: rgb(11 16 32 / 0.9);
		box-shadow: inset 0 0 0 2px var(--cyan);
	}

	.tags {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	.features {
		list-style: none;
		padding: 0;
		margin: 1rem 0 1.5rem;
		display: grid;
		gap: 0.35rem;
	}
	.features li::before {
		content: '◆';
		margin-right: 0.6rem;
		color: var(--cyan);
		font-size: 0.8em;
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
		margin: 0 0 1.5rem;
	}
	.facts dt {
		font-family: var(--font-mono);
		font-size: 1.15rem;
		color: var(--dim);
		text-transform: uppercase;
	}
	.facts dd {
		margin: 0;
		color: var(--white);
		font-weight: 600;
	}

	.progress {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 0.35rem 1rem;
		margin-bottom: 1.75rem;
		font-family: var(--font-mono);
		font-size: 1.2rem;
		color: var(--muted);
	}
	.progress > span:first-child {
		grid-column: 1 / -1;
	}
	.bar {
		height: 1.25rem;
		padding: 3px;
		background: var(--bg);
		box-shadow: inset 0 0 0 3px var(--shadow);
	}
	.fill {
		height: 100%;
		background: repeating-linear-gradient(90deg, var(--cyan) 0 10px, var(--sky) 10px 12px);
	}
	.pct {
		color: var(--cyan);
	}

	/* ---------- about ---------- */
	.about {
		display: grid;
		grid-template-columns: 1.4fr 1fr;
		gap: 3rem;
		align-items: center;
	}
	.about-text {
		color: var(--muted);
		max-width: 38rem;
	}
	.stats {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1rem;
	}
	.stats li {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		padding: 1rem 1.5rem;
	}
	.stats strong {
		font-family: var(--font-pixel);
		font-weight: 400;
		font-size: 2.75rem;
		line-height: 1;
		min-width: 2.5rem;
	}
	.stats span {
		font-family: var(--font-mono);
		font-size: 1.4rem;
	}

	/* ---------- team ---------- */
	.team {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 1.5rem;
	}
	.member {
		padding: 2rem 1.5rem;
		text-align: center;
		transition: transform 120ms steps(3);
	}
	.member:hover {
		transform: translateY(-6px);
	}
	.avatar {
		width: fit-content;
		margin: 0 auto 1.25rem;
		padding: var(--px);
		background: var(--frost);
	}
	.member h3 {
		font-size: 1.5rem;
		margin-bottom: 0.25rem;
	}
	.role {
		margin: 0 0 0.75rem;
		font-family: var(--font-mono);
		font-size: 1.3rem;
		color: var(--cyan);
	}
	.bio {
		margin: 0;
		color: var(--muted);
	}

	/* ---------- devlog ---------- */
	.row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 2.5rem;
	}
	.row .lead {
		margin-bottom: 0;
	}
	.posts {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
		gap: 1.5rem;
	}
	.post {
		display: flex;
		flex-direction: column;
		height: 100%;
		padding: 1.5rem;
		color: var(--text);
		text-decoration: none;
		transition: transform 120ms steps(3);
	}
	.post:hover {
		color: var(--text);
		transform: translateY(-6px);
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
	.post h3 {
		font-size: 1.4rem;
	}
	.post p {
		color: var(--muted);
		margin: 0 0 1rem;
	}
	.more {
		margin-top: auto;
		font-family: var(--font-mono);
		font-size: 1.25rem;
		color: var(--cyan);
	}

	/* ---------- contact ---------- */
	.contact {
		padding: clamp(2rem, 6vw, 4rem);
		text-align: center;
		background:
			radial-gradient(ellipse at top, rgb(155 92 255 / 0.18), transparent 60%), var(--bg-card);
	}
	.contact .lead {
		margin-inline: auto;
	}
	.follow {
		margin: 2.5rem 0 1rem;
		font-family: var(--font-mono);
		font-size: 1.3rem;
		color: var(--dim);
		text-transform: uppercase;
	}
	.socials {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
	}
	.socials small {
		font-family: var(--font-mono);
		font-size: 1rem;
	}

	/* ---------- responsive ---------- */
	@media (max-width: 52rem) {
		.hero {
			min-height: auto;
			padding-block: 4rem;
		}
		.hero-inner {
			grid-template-columns: 1fr;
			text-align: center;
		}
		.hero-logo {
			justify-self: center;
		}
		.actions {
			justify-content: center;
		}
		.game,
		.about {
			grid-template-columns: 1fr;
		}
		.facts {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
