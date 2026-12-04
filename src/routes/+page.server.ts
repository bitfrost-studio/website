import type { PageServerLoad } from './$types';

// Set at image build time by deploy.sh (see Dockerfile)
export const load: PageServerLoad = () => {
	return {
		commit: process.env.GIT_COMMIT ?? 'dev',
		builtAt: process.env.BUILD_TIME ?? 'local'
	};
};
