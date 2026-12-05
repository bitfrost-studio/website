// Our games, newest first. Every game gets its own page at /games/<slug>.
// All games are free Windows downloads (.exe), there is no store page.
// Each paragraph is one string; both languages are required.

import type { Locale } from './i18n.ts';

type Localized<T> = Record<Locale, T>;

export interface Download {
	/** File name of the .exe, e.g. `my-game-0.1.0.exe`. */
	file: string;
	version: string;
	/** Human readable, e.g. `48 MB`. */
	size: string;
}

export const storySections = ['development', 'motivation', 'problems', 'bugs'] as const;
export type StorySection = (typeof storySections)[number];

export interface Game {
	slug: string;
	title: string;
	tags: string[];
	/** Development progress, 0-100 */
	progress: number;
	status: Localized<string>;
	release: Localized<string>;
	pitch: Localized<string>;
	features: Localized<string[]>;
	/** Leave out until there is a build to download. */
	download?: Download;
	/** How it was made, why, what went wrong and the funniest bugs. */
	story: Record<StorySection, Localized<string[]>>;
}

/**
 * Where a download is served. The backend will later serve exactly the files listed in `games`
 * (read-only, fixed list, no uploads), so this list is the single source of truth.
 */
export function downloadPath(download: Download): string {
	return `/downloads/${encodeURIComponent(download.file)}`;
}

export const games: Game[] = [
	{
		slug: 'roguelike',
		title: 'Codename: TBA',
		tags: ['Roguelike', 'Pixel art'],
		progress: 15,
		status: { en: 'Early prototype', de: 'Früher Prototyp' },
		release: { en: 'When it is ready', de: 'Wenn es fertig ist' },
		pitch: {
			en: 'Our first game as BitFrost: a roguelike where every run is different, every death teaches you something and every victory is earned.',
			de: 'Unser erstes Spiel als BitFrost: ein Roguelike, in dem jeder Run anders ist, jeder Tod dir etwas beibringt und jeder Sieg verdient ist.'
		},
		features: {
			en: [
				'Procedurally generated runs',
				'Permadeath with meta-progression',
				'Hand-made pixel art',
				'Tight, readable combat'
			],
			de: [
				'Prozedural generierte Runs',
				'Permadeath mit Meta-Progression',
				'Handgemachte Pixel-Art',
				'Präzises, gut lesbares Kampfsystem'
			]
		},
		story: {
			development: {
				en: ['Coming soon: engine, tools and how a run is put together.'],
				de: ['Folgt bald: Engine, Tools und wie ein Run zusammengebaut wird.']
			},
			motivation: {
				en: ['Coming soon: why we wanted to make a roguelike in the first place.'],
				de: ['Folgt bald: warum wir überhaupt ein Roguelike machen wollten.']
			},
			problems: {
				en: ['Coming soon: what went wrong and how we fixed it (or did not).'],
				de: ['Folgt bald: was schiefging und wie wir es gelöst haben (oder auch nicht).']
			},
			bugs: {
				en: ['Coming soon: the funniest bugs we ran into.'],
				de: ['Folgt bald: die lustigsten Bugs, über die wir gestolpert sind.']
			}
		}
	}
];

export function getGame(slug: string): Game | undefined {
	return games.find((game) => game.slug === slug);
}
