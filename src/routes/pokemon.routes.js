import express from "express";
import { fetchPokemonById, fetchPokemonByType, fetchPokemons } from "../controllers/pokemon.controller.js";
import { validate } from "../middlewares/validate.js";
import { listQuerySchema, typeQuerySchema, idParamSchema } from "../validators/pokemon.validators.js";

export const pokemonRoutes = express.Router();

pokemonRoutes.get('/', validate(listQuerySchema, "query"), fetchPokemons);

pokemonRoutes.get('/type', validate(typeQuerySchema, "query"), fetchPokemonByType);

pokemonRoutes.get('/:id', validate(idParamSchema, "params"), fetchPokemonById);
