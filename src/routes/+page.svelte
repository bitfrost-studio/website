<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>BitFrost Studio</title>
</svelte:head>

<main>
	<h1>BitFrost Studio</h1>
	<p class="status"><span class="dot"></span> Es läuft. Die Website ist online.</p>
	<dl>
		<dt>Commit</dt>
		<dd><code>{data.commit}</code></dd>
		<dt>Gebaut</dt>
		<dd><code>{data.builtAt}</code></dd>
	</dl>
</main>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		background: #0b0f1a;
		color: #e6e9f2;
	}
	main {
		min-height: 100vh;
		display: grid;
		place-content: center;
		text-align: center;
		gap: 0.5rem;
	}
	h1 {
		margin: 0;
		font-size: clamp(2rem, 6vw, 3.5rem);
		letter-spacing: 0.02em;
	}
	.status {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}
	.dot {
		width: 0.6rem;
		height: 0.6rem;
		border-radius: 50%;
		background: #3ddc84;
	}
	dl {
		display: grid;
		grid-template-columns: auto auto;
		gap: 0.25rem 1rem;
		margin: 1.5rem auto 0;
		opacity: 0.7;
		font-size: 0.9rem;
	}
	dt {
		text-align: right;
	}
	dd {
		margin: 0;
		text-align: left;
	}
</style>
