import express from "express";
import mongoose, { disconnect } from "mongoose";
import { connectToDatabase, disconnectFromDatabase } from "./db.js";
import { pokemonRoutes } from "./routes/pokemon.routes.js";

export const app = express();
app.use(express.json());

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, PATCH");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    next();
});

app.use('/pokemons', pokemonRoutes);

if (process.env.NODE_ENV !== "test") {
    await connectToDatabase();
    app.listen(3000);
    process.on("SIGINT", async () => {
        await disconnectFromDatabase();
        process.exit();
    });
}