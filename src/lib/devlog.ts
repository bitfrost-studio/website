// Devlog posts, newest first. Each paragraph is one string; both languages are required.
// To add a post: copy an entry, give it a unique `slug` and today's `date` (YYYY-MM-DD).

import type { Locale } from './i18n.ts';

type Localized<T> = Record<Locale, T>;

export interface Post {
	slug: string;
	date: string;
	tag: string;
	title: Localized<string>;
	summary: Localized<string>;
	body: Localized<string[]>;
}

export const posts: Post[] = [
	{
		slug: 'hello-world',
		date: '2026-12-05',
		tag: 'Studio',
		title: {
			en: 'Hello, world! BitFrost Studio is live',
			de: 'Hallo Welt! BitFrost Studio ist online'
		},
		summary: {
			en: 'Our website is up. Here is who we are and what we are working on.',
			de: 'Unsere Website ist online. Hier erfahrt ihr, wer wir sind und woran wir arbeiten.'
		},
		body: {
			en: [
				'Welcome to the very first devlog entry of BitFrost Studio!',
				'We are two friends who decided to turn our endless game ideas into actual games. Our first project as a studio is a roguelike, and it is still in an early prototype phase.',
				'In this devlog we will share progress, experiments, failed ideas and everything in between. Stay tuned!'
			],
			de: [
				'Willkommen zum allerersten Devlog-Eintrag von BitFrost Studio!',
				'Wir sind zwei Freunde, die beschlossen haben, aus unseren endlosen Spielideen echte Spiele zu machen. Unser erstes Projekt als Studio ist ein Roguelike, das sich noch in einer frühen Prototyp-Phase befindet.',
				'In diesem Devlog teilen wir Fortschritte, Experimente, gescheiterte Ideen und alles dazwischen. Bleibt dran!'
			]
		}
	}
];

export function getPost(slug: string): Post | undefined {
	return posts.find((post) => post.slug === slug);
}
