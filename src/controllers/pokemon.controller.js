import { Pokemon } from "../models/pokemon.js";

export const fetchPokemons = async (req, res, next) => {
    try {
        const pokemons = await Pokemon.find({}, {_id: 0, pokedex_id: 1, "name.fr": 1, "types.name": 1, "sprites.regular": 1, "sprites.shiny": 1 }).sort({ pokedex_id: 1 });
        res.json(pokemons);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};