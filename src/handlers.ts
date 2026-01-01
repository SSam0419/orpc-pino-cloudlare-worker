import { LoggingHandlerPlugin } from '@orpc/experimental-pino';
import { OpenAPIHandler } from '@orpc/openapi/fetch';
import { onError } from '@orpc/server';
import { CORSPlugin } from '@orpc/server/plugins';
import pino from 'pino';
import { apiRouter } from './api-router';

const logger = pino();

export const apiHandler = new OpenAPIHandler(apiRouter, {
	plugins: [
		new LoggingHandlerPlugin({
			logger,
			generateId: ({ request }) => crypto.randomUUID(),
			logRequestResponse: true,
			logRequestAbort: true,
		}),
		new CORSPlugin(),
	],
	interceptors: [
		onError((error) => {
			console.error(error);
		}),
	],
});
