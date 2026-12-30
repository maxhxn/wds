import pino, { type Logger } from "pino";
import env from "./config.js";

const isProd = env.NODE_ENV === "production";

export const logger: Logger = pino({
	level: process.env.LOG_LEVEL ?? (isProd ? "info" : "debug"),
	redact: {
		paths: ["req.headers.authorization", "*.password", "*.token"],
		censor: "[REDACTED]",
	},
	transport: !isProd
		? {
				target: "pino-pretty",
				options: {
					colorize: true,
					translateTime: "SYS:standard",
					ignore: "pid,hostname",
				},
			}
		: undefined,
});
