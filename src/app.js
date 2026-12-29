import express from "express";
import helmet from "helmet";
import { connectToDatabase, disconnectFromDatabase, isDatabaseConnected } from "./db.js";
import { pokemonRoutes } from "./routes/pokemon.routes.js";
import { corsMiddleware } from "./middlewares/cors.js";
import { apiLimiter } from "./middlewares/rateLimit.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";
import { env } from "./config/env.js";

export const app = express();

app.set("trust proxy", env.trustProxy);

app.set("query parser", "simple");

app.disable("x-powered-by");

app.get("/health", (req, res) => {
    if (env.nodeEnv !== "test" && !isDatabaseConnected()) {
        return res.status(503).json({ status: "error", database: "disconnected" });
    }
    res.status(200).json({ status: "ok" });
});

app.use(helmet());
app.use(corsMiddleware);
app.use(apiLimiter);

app.use("/pokemons", pokemonRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

if (env.nodeEnv !== "test") {
    await connectToDatabase();
    const server = app.listen(env.port, () => {
        console.log(`Server listening on port ${env.port}`);
    });
    const shutdown = async () => {
        server.close();
        await disconnectFromDatabase();
        process.exit();
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
}
