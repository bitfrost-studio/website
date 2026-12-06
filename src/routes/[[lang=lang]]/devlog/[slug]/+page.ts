import { error } from '@sveltejs/kit';
import { getPost } from '#lib/devlog.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const post = getPost(params.slug);
	if (!post) error(404, 'Not found');
	return { post };
};
