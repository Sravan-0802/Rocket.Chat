import type { IncomingMessage, ServerResponse } from 'node:http';

import { mountNodeHandler } from '@rocket.chat/http-router';

import { setStaticFilesHeaders } from '../lib/cors/cors';
import { httpApp } from '../lib/http/httpServer';

const answerNotFound = (req: IncomingMessage, res: ServerResponse) => {
	setStaticFilesHeaders(req, res);
	res.writeHead(404);
	res.end('Not found');
};

mountNodeHandler(httpApp, answerNotFound, { prefix: __meteor_runtime_config__.ROOT_URL_PATH_PREFIX || '', path: '/file-decrypt' });
