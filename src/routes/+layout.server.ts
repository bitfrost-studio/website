import type { LayoutServerLoad } from './$types';

// Set at image build time by deploy.sh (see Dockerfile), shown in the footer
export const load: LayoutServerLoad = () => {
	return {
		commit: process.env.GIT_COMMIT ?? 'dev',
		builtAt: process.env.BUILD_TIME ?? 'local'
	};
};
