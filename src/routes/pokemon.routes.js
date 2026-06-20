import express from "express";
import {fetchPokemons} from "../controllers/pokemon.controller.js"
export const pokemonRoutes = express.Router();

pokemonRoutes.get('/', fetchPokemons);