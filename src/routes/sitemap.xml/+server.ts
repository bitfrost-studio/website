import { posts } from '#lib/devlog.ts';
import { games } from '#lib/games.ts';
import { absoluteUrl, locales } from '#lib/i18n.ts';
import { site } from '#lib/site.ts';
import type { RequestHandler } from './$types';

const pages = [
	'/',
	'/games',
	'/devlog',
	'/imprint',
	'/privacy',
	...games.map((g) => `/games/${g.slug}`),
	...posts.map((p) => `/devlog/${p.slug}`)
];

export const GET: RequestHandler = () => {
	const urls = pages.flatMap((path) =>
		locales.map((lang) => {
			const alternates = locales
				.map(
					(l) =>
						`<xhtml:link rel="alternate" hreflang="${l}" href="${absoluteUrl(site.url, path, l)}"/>`
				)
				.join('');
			return `<url><loc>${absoluteUrl(site.url, path, lang)}</loc>${alternates}</url>`;
		})
	);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'max-age=3600' }
	});
};
