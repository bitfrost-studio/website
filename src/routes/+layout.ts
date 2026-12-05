import { dictionaries } from '#lib/content.ts';
import { localeFromPath } from '#lib/i18n.ts';
import type { LayoutLoad } from './$types';

// The locale comes from the URL (not the route params) so the error page knows it as well.
export const load: LayoutLoad = ({ url, data }) => {
	const lang = localeFromPath(url.pathname);
	return { ...data, lang, t: dictionaries[lang] };
};
