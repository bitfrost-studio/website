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
		games: 'Games',
		team: 'Team',
		devlog: 'Devlog',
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
		more: 'More about the game',
		status: 'Status',
		progressLabel: 'Development progress',
		platforms: 'Platform',
		platformsValue: 'Windows (.exe)',
		release: 'Release',
		price: 'Price',
		priceValue: 'Free',
		screenshotsSoon: 'Screenshots coming soon',
		download: 'Free download',
		downloadSoon: 'Free download coming soon',
		downloadNote: 'Free for Windows. No account, no store, just the .exe.',
		version: 'Version',
		size: 'Size',
		story: {
			development: 'How it is made',
			motivation: 'Why we are making it',
			problems: 'Problems along the way',
			bugs: 'Funny bugs'
		}
	},
	games: {
		title: 'Games',
		intro: 'Everything we have made or are making. All our games are free.',
		back: 'All games'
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
		text: 'Questions, feedback, bug reports or just want to talk about games? Drop us a message.',
		email: 'Email us',
		follow: 'Follow us',
		soon: 'soon'
	},
	footer: {
		imprint: 'Imprint',
		privacy: 'Privacy',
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
		games: 'Spiele',
		team: 'Team',
		devlog: 'Devlog',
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
		more: 'Mehr zum Spiel',
		status: 'Status',
		progressLabel: 'Entwicklungsfortschritt',
		platforms: 'Plattform',
		platformsValue: 'Windows (.exe)',
		release: 'Release',
		price: 'Preis',
		priceValue: 'Kostenlos',
		screenshotsSoon: 'Screenshots folgen bald',
		download: 'Kostenlos herunterladen',
		downloadSoon: 'Kostenloser Download folgt bald',
		downloadNote: 'Kostenlos für Windows. Kein Account, kein Store, einfach die .exe.',
		version: 'Version',
		size: 'Größe',
		story: {
			development: 'Wie es entsteht',
			motivation: 'Warum wir es machen',
			problems: 'Probleme unterwegs',
			bugs: 'Lustige Bugs'
		}
	},
	games: {
		title: 'Spiele',
		intro: 'Alles, was wir gemacht haben oder gerade machen. Alle unsere Spiele sind kostenlos.',
		back: 'Alle Spiele'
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
		text: 'Fragen, Feedback, Bugreports oder einfach Lust, über Spiele zu reden? Schreib uns.',
		email: 'E-Mail schreiben',
		follow: 'Folge uns',
		soon: 'bald'
	},
	footer: {
		imprint: 'Impressum',
		privacy: 'Datenschutz',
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
