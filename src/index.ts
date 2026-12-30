import app from "./app.js";

const server = app.listen(3000, async () => {
	console.log("Server is up at http://localhost:3000");
});

process.on("SIGTERM", async (): Promise<any> => {
	server.close(async () => {
		process.exit(0);
	});
});
