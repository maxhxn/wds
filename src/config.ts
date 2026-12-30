import "dotenv/config";
import * as z from "zod";

const Configurations = z.object({
	NODE_ENV: z.string(),
	PORT: z.coerce.number().default(3000),
});

type Env = z.infer<typeof Configurations>;

const env = Configurations.parse(process.env);

export default env;
