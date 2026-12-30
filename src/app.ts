import type { Express, Request, Response } from "express";
import express from "express";

const app: Express = express();

app.use(express.json());

export default app;
