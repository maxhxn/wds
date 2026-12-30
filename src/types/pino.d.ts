import "pino";

declare module "pino" {
	interface LogFnFields {
		requestId?: string;
		jobId?: string;
	}
}
