import express from "express";
import {fetchPokemonById, fetchPokemonByType, fetchPokemons, setPokemonToFav} from "../controllers/pokemon.controller.js"
export const pokemonRoutes = express.Router();

pokemonRoutes.get('/', fetchPokemons);

pokemonRoutes.get('/type', fetchPokemonByType);

pokemonRoutes.get('/:id', fetchPokemonById);

pokemonRoutes.patch('/:id', setPokemonToFav);