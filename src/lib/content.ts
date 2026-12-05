// All UI copy, English and German. English is the source of truth for the shape (`Dict`),
// so TypeScript complains if a German string is missing.
// Texts with "TBA" / "[...]" are placeholders.

import type { Locale } from './i18n.ts';

const en = {
	meta: {
		description:
			'BitFrost Studio is a tiny indie game studio of two friends. We are currently building a roguelike.'
	},
	nav: {
		game: 'Game',
		team: 'Team',
		devlog: 'Devlog',
		press: 'Press',
		contact: 'Contact',
		skip: 'Skip to content',
		language: 'Language'
	},
	hero: {
		eyebrow: 'Indie game studio',
		tagline: 'Games and side projects by two friends.',
		ctaGame: 'See what we are building',
		ctaDevlog: 'Read the devlog'
	},
	game: {
		heading: 'Now in development',
		codename: 'Codename: TBA',
		genre: 'Roguelike',
		pitch:
			'Our first game as BitFrost: a roguelike where every run is different, every death teaches you something and every victory is earned.',
		features: [
			'Procedurally generated runs',
			'Permadeath with meta-progression',
			'Hand-made pixel art',
			'Tight, readable combat'
		],
		status: 'Status',
		statusValue: 'Early prototype',
		progressLabel: 'Development progress',
		platforms: 'Platforms',
		platformsValue: 'PC (planned)',
		release: 'Release',
		releaseValue: 'When it is ready',
		screenshotsSoon: 'Screenshots coming soon',
		wishlistSoon: 'Store page coming soon'
	},
	about: {
		heading: 'Who we are',
		text: [
			'BitFrost Studio is two friends who could not stop talking about game ideas, so we started building them.',
			'We make small, focused games with pixel art, tight mechanics and a lot of love for the details. Next to our main project there is always a side project or two.'
		],
		stats: [
			{ value: '2', label: 'Developers' },
			{ value: '1', label: 'Game in progress' },
			{ value: '∞', label: 'Ideas in the backlog' }
		]
	},
	team: {
		heading: 'The team',
		intro: 'The people behind the pixels.',
		members: [
			{ name: 'Player One', role: 'Role TBA', bio: 'Short bio coming soon.', seed: 'bitfrost-1' },
			{ name: 'Player Two', role: 'Role TBA', bio: 'Short bio coming soon.', seed: 'bitfrost-2' },
			{
				name: 'Player Three',
				role: 'Role TBA',
				bio: 'Short bio coming soon.',
				seed: 'bitfrost-3'
			}
		]
	},
	devlog: {
		heading: 'Devlog',
		intro: 'Progress, experiments and behind-the-scenes notes from the studio.',
		readMore: 'Read more',
		all: 'All posts',
		back: 'Back to the devlog',
		empty: 'No posts yet.'
	},
	contact: {
		heading: 'Say hello',
		text: 'Questions, feedback, press inquiries or just want to talk about games? Drop us a message.',
		email: 'Email us',
		follow: 'Follow us',
		soon: 'soon'
	},
	press: {
		title: 'Press kit',
		intro: 'Everything you need to write about BitFrost Studio. Free to use for coverage.',
		factsheet: 'Factsheet',
		facts: [
			{ label: 'Developer', value: 'BitFrost Studio' },
			{ label: 'Based in', value: 'Germany' },
			{ label: 'Founded', value: 'TBA' },
			{ label: 'Team size', value: '2' },
			{ label: 'Current project', value: 'Untitled roguelike (in development)' }
		],
		about: 'About',
		aboutText:
			'BitFrost Studio is a small independent game studio founded by two friends. The studio is currently working on its first title, a roguelike with pixel art.',
		assets: 'Logos & artwork',
		download: 'Download',
		contact: 'Press contact'
	},
	footer: {
		imprint: 'Imprint',
		privacy: 'Privacy',
		press: 'Press kit',
		made: 'Made with frost and pixels.'
	},
	error: {
		notFoundTitle: 'You died',
		notFoundText: 'Run ended on floor 404. This page does not exist (anymore).',
		otherTitle: 'Something broke',
		otherText: 'An unexpected error ended this run. Please try again later.',
		respawn: 'Respawn'
	}
};

export type Dict = typeof en;

const de: Dict = {
	meta: {
		description:
			'BitFrost Studio ist ein kleines Indie-Gamestudio von zwei Freunden. Aktuell entwickeln wir ein Roguelike.'
	},
	nav: {
		game: 'Spiel',
		team: 'Team',
		devlog: 'Devlog',
		press: 'Presse',
		contact: 'Kontakt',
		skip: 'Zum Inhalt springen',
		language: 'Sprache'
	},
	hero: {
		eyebrow: 'Indie-Gamestudio',
		tagline: 'Spiele und Nebenprojekte von zwei Freunden.',
		ctaGame: 'Unser aktuelles Projekt',
		ctaDevlog: 'Zum Devlog'
	},
	game: {
		heading: 'In Entwicklung',
		codename: 'Codename: TBA',
		genre: 'Roguelike',
		pitch:
			'Unser erstes Spiel als BitFrost: ein Roguelike, in dem jeder Run anders ist, jeder Tod dir etwas beibringt und jeder Sieg verdient ist.',
		features: [
			'Prozedural generierte Runs',
			'Permadeath mit Meta-Progression',
			'Handgemachte Pixel-Art',
			'Präzises, gut lesbares Kampfsystem'
		],
		status: 'Status',
		statusValue: 'Früher Prototyp',
		progressLabel: 'Entwicklungsfortschritt',
		platforms: 'Plattformen',
		platformsValue: 'PC (geplant)',
		release: 'Release',
		releaseValue: 'Wenn es fertig ist',
		screenshotsSoon: 'Screenshots folgen bald',
		wishlistSoon: 'Store-Seite folgt bald'
	},
	about: {
		heading: 'Wer wir sind',
		text: [
			'BitFrost Studio sind zwei Freunde, die nicht aufhören konnten, über Spielideen zu reden, also haben wir angefangen, sie zu bauen.',
			'Wir machen kleine, fokussierte Spiele mit Pixel-Art, durchdachten Mechaniken und viel Liebe zum Detail. Neben dem Hauptprojekt läuft immer noch das eine oder andere Nebenprojekt.'
		],
		stats: [
			{ value: '2', label: 'Entwickler' },
			{ value: '1', label: 'Spiel in Arbeit' },
			{ value: '∞', label: 'Ideen im Backlog' }
		]
	},
	team: {
		heading: 'Das Team',
		intro: 'Die Menschen hinter den Pixeln.',
		members: [
			{ name: 'Player One', role: 'Rolle folgt', bio: 'Kurzbio folgt bald.', seed: 'bitfrost-1' },
			{ name: 'Player Two', role: 'Rolle folgt', bio: 'Kurzbio folgt bald.', seed: 'bitfrost-2' },
			{
				name: 'Player Three',
				role: 'Rolle folgt',
				bio: 'Kurzbio folgt bald.',
				seed: 'bitfrost-3'
			}
		]
	},
	devlog: {
		heading: 'Devlog',
		intro: 'Fortschritte, Experimente und Blicke hinter die Kulissen.',
		readMore: 'Weiterlesen',
		all: 'Alle Beiträge',
		back: 'Zurück zum Devlog',
		empty: 'Noch keine Beiträge.'
	},
	contact: {
		heading: 'Sag hallo',
		text: 'Fragen, Feedback, Presseanfragen oder einfach Lust, über Spiele zu reden? Schreib uns.',
		email: 'E-Mail schreiben',
		follow: 'Folge uns',
		soon: 'bald'
	},
	press: {
		title: 'Presskit',
		intro:
			'Alles, was du brauchst, um über BitFrost Studio zu berichten. Für Berichterstattung frei nutzbar.',
		factsheet: 'Fakten',
		facts: [
			{ label: 'Entwickler', value: 'BitFrost Studio' },
			{ label: 'Standort', value: 'Deutschland' },
			{ label: 'Gegründet', value: 'TBA' },
			{ label: 'Teamgröße', value: '2' },
			{ label: 'Aktuelles Projekt', value: 'Roguelike ohne Titel (in Entwicklung)' }
		],
		about: 'Über uns',
		aboutText:
			'BitFrost Studio ist ein kleines unabhängiges Gamestudio, gegründet von zwei Freunden. Aktuell arbeitet das Studio an seinem ersten Titel, einem Roguelike mit Pixel-Art.',
		assets: 'Logos & Artwork',
		download: 'Herunterladen',
		contact: 'Pressekontakt'
	},
	footer: {
		imprint: 'Impressum',
		privacy: 'Datenschutz',
		press: 'Presskit',
		made: 'Gemacht mit Frost und Pixeln.'
	},
	error: {
		notFoundTitle: 'Du bist gestorben',
		notFoundText: 'Run beendet auf Ebene 404. Diese Seite gibt es nicht (mehr).',
		otherTitle: 'Etwas ist kaputt',
		otherText:
			'Ein unerwarteter Fehler hat diesen Run beendet. Bitte versuche es später noch einmal.',
		respawn: 'Respawn'
	}
};

export const dictionaries: Record<Locale, Dict> = { en, de };
