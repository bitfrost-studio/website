import { error } from '@sveltejs/kit';
import { getGame } from '#lib/games.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const game = getGame(params.slug);
	if (!game) error(404, 'Not found');
	return { game };
};
