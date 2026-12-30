import type { Express, Request, Response } from "express";
import express from "express";
import { logRequestID } from "./middlewares/logReqId.js";
import { requestLogger } from "./middlewares/reqLogger.js";

const app: Express = express();
app.set("etag", false); // no etag sirrrrrrr

app.use(express.json());

// mw for logging
app.use(logRequestID);
app.use(requestLogger);

// health route
app.get("/health", async (req: Request, res: Response) => {
	res.json({
		status: 200,
		msg: "Server is up and running at 3000 locally",
	});
	req.log.info("health route reached");
});

export default app;
