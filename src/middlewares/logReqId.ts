import type { NextFunction, Request, Response } from "express";
import { logger } from "../logger.js";

export function logRequestID(
	req: Request,
	res: Response,
	next: NextFunction,
): void {
	req.id = req.get("x-request-id") ?? crypto.randomUUID();
	res.setHeader("X-Request-Id", req.id);
	req.log = logger.child({ requestId: req.id });
	next();
}
