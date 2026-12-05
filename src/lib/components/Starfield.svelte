<script lang="ts">
	// Pixel-art background: twinkling stars, a drifting aurora band (like the banner)
	// and light snowfall. Rendered at 1/PIXEL resolution and scaled up with `pixelated`.
	// Respects prefers-reduced-motion (draws one static frame) and pauses in hidden tabs.
	// Easter egg: the Konami code triggers a blizzard.
	import { onMount } from 'svelte';

	const PIXEL = 4;
	const FPS = 30;

	const STAR_COLORS = ['#5b6a99', '#8fa6c8', '#9fdcff', '#d6ecff'];
	const AURORA = [
		'#224a63',
		'#1f415c',
		'#2d5783',
		'#1f365a',
		'#272b63',
		'#35458b',
		'#31275e',
		'#3a265a'
	];
	const FROST_COLORS = ['#d6ecff', '#9fdcff', '#7df9ff', '#ffffff'];
	const KONAMI = [
		'ArrowUp',
		'ArrowUp',
		'ArrowDown',
		'ArrowDown',
		'ArrowLeft',
		'ArrowRight',
		'ArrowLeft',
		'ArrowRight',
		'b',
		'a'
	];

	// Blizzard timeline in ms: build up, full storm, calm down
	const STORM_RISE = 1500;
	const STORM_HOLD = 6000;
	const STORM_FALL = 4000;
	const STORM_TOTAL = STORM_RISE + STORM_HOLD + STORM_FALL;

	let canvas: HTMLCanvasElement;

	interface Star {
		x: number;
		y: number;
		sparkle: boolean;
		color: number;
		phase: number;
		speed: number;
	}
	interface Flake {
		x: number;
		y: number;
		/** depth 0.3 (far, small, slow) .. 1 (near, big, fast) */
		z: number;
		phase: number;
		/** blizzard flakes are not respawned once the storm calms down */
		storm: boolean;
	}
	interface FrostPixel {
		x: number;
		y: number;
		/** storm intensity needed before this pixel freezes */
		at: number;
		color: string;
	}

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let w = 0;
		let h = 0;
		let stars: Star[] = [];
		let flakes: Flake[] = [];
		let frost: FrostPixel[] = [];
		let stormStart = -Infinity;
		let raf = 0;
		let last = 0;

		const rand = (min: number, max: number) => min + Math.random() * (max - min);
		const smooth = (x: number) => x * x * (3 - 2 * x);
		const baseFlakes = () => Math.round(w / 12);

		/** 0 = calm, 1 = full blizzard; eases in and out */
		function intensity(t: number): number {
			const s = t - stormStart;
			if (s < 0 || s > STORM_TOTAL) return 0;
			if (s < STORM_RISE) return smooth(s / STORM_RISE);
			if (s < STORM_RISE + STORM_HOLD) return 1;
			return smooth(1 - (s - STORM_RISE - STORM_HOLD) / STORM_FALL);
		}

		/** Wind in canvas px per frame, with gusts while the storm is on */
		function wind(t: number, i: number): number {
			const gust = 0.6 + 0.4 * Math.sin(t * 0.0013) + 0.25 * Math.sin(t * 0.0041);
			return i * 2.2 * gust;
		}

		function velocity(f: Flake, t: number, i: number) {
			const vy = (0.15 + f.z * 0.35) * (1 + i * 2.5);
			const vx = Math.sin(f.phase + t * 0.001) * 0.15 + wind(t, i) * f.z;
			return { vx, vy };
		}

		/** Spawn a flake on the edge the wind blows from, so the whole screen gets covered */
		function spawn(f: Flake, t: number, i: number) {
			f.z = rand(0.3, 1);
			f.phase = rand(0, Math.PI * 2);
			const { vx, vy } = velocity(f, t, i);
			const fromSide = Math.random() < Math.abs(vx) / (Math.abs(vx) + vy);
			if (fromSide) {
				f.x = vx > 0 ? -2 : w + 2;
				f.y = rand(-2, h);
			} else {
				f.x = rand(0, w);
				f.y = -2;
			}
		}

		function newFlake(storm: boolean): Flake {
			return { x: rand(0, w), y: rand(0, h), z: rand(0.3, 1), phase: rand(0, 6.28), storm };
		}

		function buildFrost() {
			// Frost creeping in from the edges like on a frozen window: thick in the corners,
			// thin in the middle of each edge, with jagged "fingers". Pixels near the edge
			// freeze first (low `at`), the inner ones only at full storm.
			frost = [];
			const depth = Math.max(10, Math.round(Math.min(w, h) * 0.16));
			const seedA = rand(0, 100);
			const seedB = rand(0, 100);
			for (let y = 0; y < h; y++) {
				for (let x = 0; x < w; x++) {
					const dx = Math.min(x, w - 1 - x);
					const dy = Math.min(y, h - 1 - y);
					const d = Math.min(dx, dy);
					if (d >= depth) continue;
					// position along the edge, 0 at a corner .. 1 in the middle of the edge
					const along = dx < dy ? Math.min(1, dy / (h / 2)) : Math.min(1, dx / (w / 2));
					const fingers =
						0.55 + 0.25 * Math.sin(along * 37 + seedA) + 0.2 * Math.sin(along * 91 + seedB);
					const reach = depth * (1 - along * 0.6) * fingers;
					if (d >= reach) continue;
					const edge = d / reach; // 0 at the edge, 1 at the frost's inner border
					if (Math.random() > 0.7 * (1 - edge) ** 1.2) continue;
					frost.push({
						x,
						y,
						at: Math.min(0.95, edge * 0.8 + Math.random() * 0.15),
						color: edge < 0.3 ? '#ffffff' : FROST_COLORS[Math.floor(Math.random() * 2)] // ice tones only
					});
				}
			}
		}

		function resize() {
			w = Math.ceil(window.innerWidth / PIXEL);
			h = Math.ceil(window.innerHeight / PIXEL);
			canvas.width = w;
			canvas.height = h;
			const count = Math.round((w * h) / 900);
			stars = Array.from({ length: count }, () => ({
				x: Math.floor(rand(0, w)),
				y: Math.floor(rand(0, h)),
				sparkle: Math.random() < 0.06,
				color: Math.floor(rand(0, STAR_COLORS.length)),
				phase: rand(0, Math.PI * 2),
				speed: rand(0.0006, 0.002)
			}));
			flakes = Array.from({ length: baseFlakes() }, () => newFlake(false));
			buildFrost();
			if (reducedMotion.matches) draw(0);
		}

		function drawAurora(t: number) {
			if (!ctx) return;
			const band = AURORA.length;
			const step = 5; // columns per "dash", gives the blocky banner look
			for (let x0 = Math.floor(w * 0.25); x0 < w; x0 += step) {
				const p = x0 / w;
				const fade = Math.min(1, (p - 0.25) * 3);
				const center =
					h * 0.32 -
					p * h * 0.22 +
					Math.sin(p * 5 + t * 0.00025) * h * 0.04 +
					Math.sin(p * 13 - t * 0.0004) * h * 0.015;
				const thickness = Math.max(4, Math.round(h * 0.03 * (0.6 + p)));
				for (let row = 0; row < thickness; row++) {
					const colorIndex = Math.min(
						band - 1,
						Math.floor((row / thickness) * band + p * 2) % band
					);
					ctx.globalAlpha = fade * (0.5 + 0.5 * Math.sin(t * 0.0006 + x0 * 0.05 + row * 0.4)) * 0.9;
					ctx.fillStyle = AURORA[colorIndex];
					ctx.fillRect(x0, Math.round(center + row - thickness / 2), step, 1);
				}
			}
			ctx.globalAlpha = 1;
		}

		function draw(t: number) {
			if (!ctx) return;
			const i = intensity(t);
			ctx.clearRect(0, 0, w, h);
			drawAurora(t);

			for (const s of stars) {
				const tw = 0.5 + 0.5 * Math.sin(s.phase + t * s.speed);
				// stars fade behind the snow during the storm
				ctx.globalAlpha = (0.25 + tw * 0.75) * (1 - i * 0.6);
				ctx.fillStyle = STAR_COLORS[s.color];
				ctx.fillRect(s.x, s.y, 1, 1);
				if (s.sparkle && tw > 0.55) {
					ctx.fillStyle = '#9fdcff';
					ctx.fillRect(s.x - 1, s.y, 3, 1);
					ctx.fillRect(s.x, s.y - 1, 1, 3);
					ctx.fillStyle = '#ffffff';
					ctx.fillRect(s.x, s.y, 1, 1);
				}
			}

			// light haze that thickens with the storm
			if (i > 0) {
				ctx.globalAlpha = i * 0.08;
				ctx.fillStyle = '#9fdcff';
				ctx.fillRect(0, 0, w, h);
			}

			for (const f of flakes) {
				const size = f.z > 0.85 ? 2 : 1;
				ctx.globalAlpha = 0.35 + f.z * 0.6;
				ctx.fillStyle = f.z > 0.6 ? '#ffffff' : '#d6ecff';
				const x = Math.round(f.x);
				const y = Math.round(f.y);
				ctx.fillRect(x, y, size, size);
				// near flakes leave a short streak when the wind is strong
				if (i > 0.4 && f.z > 0.7) {
					ctx.globalAlpha *= 0.4;
					ctx.fillRect(x - size, y - 1, size, size);
				}
			}

			if (i > 0) {
				for (const p of frost) {
					if (p.at > i) continue;
					ctx.globalAlpha = Math.min(1, (i - p.at) * 4) * 0.55;
					ctx.fillStyle = p.color;
					ctx.fillRect(p.x, p.y, 1, 1);
				}
			}
			ctx.globalAlpha = 1;
		}

		function update(t: number) {
			const i = intensity(t);

			// Storm flakes: spawn gradually along the windward edges, up to ~1 per 3 columns
			const target = baseFlakes() + Math.round(i * w * 2.2);
			const missing = target - flakes.length;
			for (let n = 0; n < Math.min(missing, Math.ceil(w / 6)); n++) {
				const f = newFlake(true);
				spawn(f, t, i);
				// at the very start, also seed the screen so it doesn't fill from one side only
				if (i < 0.5) {
					f.x = rand(0, w);
					f.y = rand(-h * 0.1, h);
				}
				flakes.push(f);
			}

			let alive = 0;
			for (const f of flakes) {
				const { vx, vy } = velocity(f, t, i);
				f.x += vx;
				f.y += vy;
				const gone = f.y > h + 2 || f.x > w + 3 || f.x < -3;
				if (gone) {
					// storm flakes melt away naturally as the storm calms, no hard cut
					if (f.storm && alive >= target) continue;
					spawn(f, t, i);
				}
				flakes[alive++] = f;
			}
			flakes.length = alive;
		}

		function frame(t: number) {
			raf = requestAnimationFrame(frame);
			if (t - last < 1000 / FPS) return;
			last = t;
			update(t);
			draw(t);
		}

		function start() {
			cancelAnimationFrame(raf);
			if (reducedMotion.matches || document.hidden) {
				draw(0);
				return;
			}
			raf = requestAnimationFrame(frame);
		}

		let konami = 0;
		function onKey(e: KeyboardEvent) {
			const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			konami = key === KONAMI[konami] ? konami + 1 : key === KONAMI[0] ? 1 : 0;
			if (konami === KONAMI.length) {
				konami = 0;
				if (reducedMotion.matches) return;
				const now = performance.now();
				// re-triggering during a storm extends it instead of restarting the build-up
				const s = now - stormStart;
				stormStart = s > 0 && s < STORM_TOTAL ? now - STORM_RISE : now;
			}
		}

		resize();
		start();
		window.addEventListener('resize', resize);
		window.addEventListener('keydown', onKey);
		document.addEventListener('visibilitychange', start);
		reducedMotion.addEventListener('change', start);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
			window.removeEventListener('keydown', onKey);
			document.removeEventListener('visibilitychange', start);
			reducedMotion.removeEventListener('change', start);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	canvas {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
		z-index: -1;
		image-rendering: pixelated;
		pointer-events: none;
	}
</style>
