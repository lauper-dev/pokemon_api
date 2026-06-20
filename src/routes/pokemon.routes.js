import express from "express";
import {fetchPokemonById, fetchPokemons} from "../controllers/pokemon.controller.js"
export const pokemonRoutes = express.Router();

pokemonRoutes.get('/', fetchPokemons);

pokemonRoutes.get('/:id', fetchPokemonById);