import { resolve } from '$app/paths';
import type { PathnameWithSearchOrHash, ResolvedPathname } from '$app/types';

export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

/** English is the default and lives at `/`, every other locale gets a prefix (`/de/...`). */
export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
	return (locales as readonly string[]).includes(value ?? '');
}

/** Reads the locale from a pathname such as `/de/devlog` (no prefix = default locale). */
export function localeFromPath(pathname: string): Locale {
	const first = pathname.split('/')[1];
	return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** Strips the locale prefix: `/de/devlog` -> `/devlog`, `/de` -> `/`. */
export function stripLocale(pathname: string): string {
	const lang = localeFromPath(pathname);
	if (lang === defaultLocale) return pathname;
	return pathname.slice(lang.length + 1) || '/';
}

/**
 * Locale-prefixed absolute path for `path` (locale-free, may contain `#hash`),
 * e.g. `localizePath('/devlog', 'de')` -> `/de/devlog`, `localizePath('/#game', 'de')` -> `/de#game`.
 * Use this for absolute URLs (canonical, hreflang, sitemap), `href` for links.
 */
export function localizePath(path: string, lang: Locale): string {
	const [pathname, hash] = path.split('#');
	let localized = pathname;
	if (lang !== defaultLocale) localized = pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;
	return localized + (hash ? `#${hash}` : '');
}

/** Link target for `<a href>` (respects the base path). */
export function href(path: string, lang: Locale): ResolvedPathname {
	// resolve() is typed against the current route list, our paths are built at runtime.
	// Depending on the routes the cast can be a no-op, hence the lint exception.
	// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
	return resolve(localizePath(path, lang) as PathnameWithSearchOrHash);
}

/** The same page in another locale (used by the language switch). */
export function switchLocale(pathname: string, lang: Locale): ResolvedPathname {
	return href(stripLocale(pathname), lang);
}

/** Absolute URL of the current page in another locale (hreflang, sitemap). */
export function absoluteUrl(origin: string, pathname: string, lang: Locale): string {
	return origin + localizePath(stripLocale(pathname), lang);
}

export function formatDate(iso: string, lang: Locale): string {
	return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	});
}
