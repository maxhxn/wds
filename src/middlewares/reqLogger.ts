import type { NextFunction, Request, Response } from "express";
import { logger } from "../logger.js";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
	const start = Date.now();

	res.on("finish", () => {
		const durationMS = Date.now() - start;
		logger.info(
			{
				method: req.method,
				route: req.route?.path ?? req.path,
				statusCode: res.statusCode,
				durationMS,
				requestId: String(req.id),
			},
			"http.request",
		);
	});

	next();
}
