import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	// Only non-default locales get a URL prefix; English lives at `/`.
	lang: (param) => (param === 'de' ? param : undefined)
});
