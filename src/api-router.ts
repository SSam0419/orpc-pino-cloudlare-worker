import { LoggerContext } from '@orpc/experimental-pino';
import { os } from '@orpc/server';

interface BaseContext {
	headers: Headers;
}
export type Context = BaseContext;
interface ORPCContext extends LoggerContext, BaseContext {}

export const apiRouter = {
	index: os
		.$context<ORPCContext>()
		.route({
			method: 'GET',
			path: '/',
		})
		.handler(async ({ context }) => {
			return { ok: true };
		}),
};
